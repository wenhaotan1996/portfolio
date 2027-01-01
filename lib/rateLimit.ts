const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

const PER_SENDER_PER_HOUR = 3;
// Holds even when someone fakes a new address for every message.
const TOTAL_PER_DAY = 50;

// Kept in memory: the site runs as one container, and a restart clearing it is fine.
let sends: { sender: string; at: number }[] = [];

/**
 * Counts a message against the limits. Returns false, without counting it, when
 * the sender or the site as a whole has already sent too many.
 */
export function allowMessage(sender: string, now = Date.now()): boolean {
  sends = sends.filter((send) => now - send.at < DAY);
  const fromSender = sends.filter(
    (send) => send.sender === sender && now - send.at < HOUR,
  );
  if (sends.length >= TOTAL_PER_DAY || fromSender.length >= PER_SENDER_PER_HOUR) {
    return false;
  }
  sends.push({ sender, at: now });
  return true;
}
