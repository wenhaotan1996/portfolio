'use server';
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  addDoc,
  collection,
  getFirestore,
  serverTimestamp,
} from 'firebase/firestore/lite';
import { headers } from 'next/headers';
import nodemailer from 'nodemailer';
import { parseContactMessage, type ContactMessage } from '@/lib/contact';
import { renderContactEmail } from '@/lib/contactEmail';
import { allowMessage } from '@/lib/rateLimit';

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

async function storeMessage(message: ContactMessage) {
  await addDoc(collection(db, 'message'), {
    ...message,
    timestamp: serverTimestamp(),
  });
}

async function emailMessage(message: ContactMessage) {
  const user = process.env.GMAIL_USER;
  // Google shows app passwords in groups of four; the spaces are not part of it.
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  if (!user || !pass) {
    throw new Error('GMAIL_USER and GMAIL_APP_PASSWORD must be set');
  }

  const gmail = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: SEND_TIMEOUT_MS,
    greetingTimeout: SEND_TIMEOUT_MS,
    socketTimeout: SEND_TIMEOUT_MS,
  });

  await gmail.sendMail({
    from: { name: 'Portfolio contact form', address: user },
    to: process.env.CONTACT_DESTINATION_EMAIL || user,
    replyTo: { name: message.name, address: message.email },
    ...renderContactEmail(message),
  });
}

function withTimeout<T>(work: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('Timed out')), SEND_TIMEOUT_MS);
  });
  return Promise.race([work, timeout]).finally(() => clearTimeout(timer));
}

/**
 * The visitor's address. A proxy appends the address it saw to the end of the
 * list, so earlier entries are whatever the visitor claimed.
 */
function senderAddress() {
  const forwarded = headers().get('x-forwarded-for');
  return forwarded?.split(',').pop()?.trim() || 'unknown';
}

/**
 * Stores a contact message and emails it. Either one is enough for the message
 * to reach me, so it only counts as failed when both do.
 */
export default async function saveMessage(
  input: ContactMessage,
): Promise<{ ok: boolean; limited?: boolean }> {
  const message = parseContactMessage(input);
  if (!message) return { ok: false };
  if (!allowMessage(senderAddress())) return { ok: false, limited: true };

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
