export type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

export const limits = { name: 100, email: 254, message: 5000 };

export const emailPattern = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

/** Checks untrusted form input. Returns the trimmed message, or null. */
export function parseContactMessage(input: unknown): ContactMessage | null {
  if (typeof input !== 'object' || input === null) return null;
  const { name, email, message } = input as Record<string, unknown>;
  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string'
  ) {
    return null;
  }

  const parsed = {
    // The name goes into an email subject, so it has to stay on one line.
    name: name.replace(/\s+/g, ' ').trim(),
    email: email.trim(),
    message: message.trim(),
  };
  const valid =
    parsed.name !== '' &&
    parsed.name.length <= limits.name &&
    emailPattern.test(parsed.email) &&
    parsed.email.length <= limits.email &&
    parsed.message !== '' &&
    parsed.message.length <= limits.message;
  return valid ? parsed : null;
}
