import type { ContactMessage } from './contact';

const escapes: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Makes visitor text safe to place in HTML, in content or in an attribute. */
const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (char) => escapes[char]);

const rivet = (align: 'left' | 'right') =>
  `<td align="${align}" style="padding:12px"><div style="width:9px;height:9px;border-radius:50%;background:#111210;font-size:0;line-height:0">&nbsp;</div></td>`;

const rivets = `<tr>${rivet('left')}${rivet('right')}</tr>`;

/**
 * Builds the email I get for a contact message, styled like the site's plate.
 * Mail apps drop stylesheets and modern layout, hence tables and inline styles.
 */
export function renderContactEmail({ name, email, message }: ContactMessage) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>');
  const preview = escapeHtml(message.slice(0, 140).replace(/\s+/g, ' '));
  const mailto = escapeHtml(
    `mailto:${encodeURIComponent(email).replace('%40', '@')}`,
  );

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Portfolio message from ${safeName}</title>
</head>
<body style="margin:0;padding:0;background:#DCDDDA">
<div style="display:none;max-height:0;overflow:hidden">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#DCDDDA">
<tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;font-family:Archivo,'Helvetica Neue',Arial,sans-serif;color:#111210;text-align:left">
<tr><td style="background:#FFD60A;border-radius:14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${rivets}
<tr><td colspan="2" style="padding:0 32px">
<h1 style="margin:0 0 22px;font-size:34px;line-height:1.05;letter-spacing:-0.02em;word-break:break-word">${safeName}<br>sent you a message</h1>
<div style="border-top:2px solid #111210;padding-top:9px;font-size:14px;line-height:1.4">Reply to</div>
<div style="font-size:17px;line-height:1.4;font-weight:bold;word-break:break-word"><a href="${mailto}" style="color:#111210">${safeEmail}</a></div>
</td></tr>
${rivets}
</table>
</td></tr>
<tr><td style="height:14px;font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="background:#FFFFFF;border-radius:14px;padding:30px 32px 32px">
<div style="font-size:17px;line-height:1.55;word-break:break-word">${safeMessage}</div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px">
<tr><td style="background:#111210;border-radius:8px"><a href="${mailto}" style="display:inline-block;padding:14px 24px;color:#FFFFFF;font-size:16px;font-weight:bold;text-decoration:none">Write a reply</a></td></tr>
</table>
</td></tr>
<tr><td style="padding:18px 4px 0;font-size:14px;line-height:1.5;color:#4A4B46">Sent from the contact form on your portfolio.</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  return {
    subject: `Portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    html,
  };
}
