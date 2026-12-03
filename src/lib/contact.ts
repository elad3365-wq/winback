/**
 * The one address customers write to for help, feedback, privacy requests and
 * failed messages. It is the WinBack business inbox the founder reads daily.
 * Keep personal details (home address, personal email) out of this file: it
 * ships to every visitor.
 */
export const SUPPORT_EMAIL = "winback.service@gmail.com";

export function supportMailto(subject: string) {
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
