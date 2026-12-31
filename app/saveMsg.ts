'use server';
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  addDoc,
  collection,
  getFirestore,
  serverTimestamp,
} from 'firebase/firestore/lite';
import { parseContactMessage, type ContactMessage } from '@/lib/contact';

const SEND_TIMEOUT_MS = 10_000;

const firebaseConfig = {
  apiKey: process.env.API_KEY,
  authDomain: process.env.AUTH_DOMAIN,
  projectId: process.env.PROJECTID,
  storageBucket: process.env.STORAGE_BUCKET,
  messagingSenderId: process.env.MESSAGING_SENDER_ID,
  appId: process.env.APP_ID,
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const ses = new SESv2Client({ region: process.env.AWS_REGION ?? 'us-west-1' });

async function storeMessage(message: ContactMessage) {
  await addDoc(collection(db, 'message'), {
    ...message,
    timestamp: serverTimestamp(),
  });
}

async function emailMessage({ name, email, message }: ContactMessage) {
  const from = process.env.CONTACT_SOURCE_EMAIL;
  const to = process.env.CONTACT_DESTINATION_EMAIL;
  if (!from || !to) {
    throw new Error(
      'CONTACT_SOURCE_EMAIL and CONTACT_DESTINATION_EMAIL must be set',
    );
  }

  // Plain text on purpose: the visitor's words are never treated as HTML.
  await ses.send(
    new SendEmailCommand({
      FromEmailAddress: from,
      Destination: { ToAddresses: [to] },
      ReplyToAddresses: [email],
      Content: {
        Simple: {
          Subject: { Charset: 'UTF-8', Data: `Portfolio message from ${name}` },
          Body: {
            Text: {
              Charset: 'UTF-8',
              Data: `Name: ${name}\nEmail: ${email}\n\n${message}`,
            },
          },
        },
      },
    }),
    { abortSignal: AbortSignal.timeout(SEND_TIMEOUT_MS) },
  );
}

function withTimeout<T>(work: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('Timed out')), SEND_TIMEOUT_MS);
  });
  return Promise.race([work, timeout]).finally(() => clearTimeout(timer));
}

/**
 * Stores a contact message and emails it. Either one is enough for the message
 * to reach me, so it only counts as failed when both do.
 */
export default async function saveMessage(
  input: ContactMessage,
): Promise<{ ok: boolean }> {
  const message = parseContactMessage(input);
  if (!message) return { ok: false };

  const [stored, emailed] = await Promise.allSettled([
    withTimeout(storeMessage(message)),
    withTimeout(emailMessage(message)),
  ]);
  if (stored.status === 'rejected') {
    console.error('Contact form: could not store the message:', stored.reason);
  }
  if (emailed.status === 'rejected') {
    console.error('Contact form: could not send the email:', emailed.reason);
  }
  return {
    ok: stored.status === 'fulfilled' || emailed.status === 'fulfilled',
  };
}
