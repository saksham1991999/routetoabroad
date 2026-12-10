/** Format only. User data stays on-device until the visitor chooses an external app. */
export function contactDraft(
  desk: string, intro: string, name: string, reach: string, note: string,
) {
  const subject = desk ? `RouteToAbroad enquiry: ${desk}` : 'RouteToAbroad enquiry';
  const body = [
    intro || 'Hello RouteToAbroad.', '',
    `Desk: ${desk || '-'}`, `Name: ${name.trim() || '-'}`,
    `Contact: ${reach.trim() || '-'}`, `Enquiry: ${note.trim() || '-'}`,
    '', 'Please tell me the next step.',
  ].join('\n');
  return { subject, body };
}

export function isContactReachValid(value: string): boolean {
  const reach = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(reach)
    || (/^\+?[\d\s().-]{7,}$/.test(reach) && reach.replace(/\D/g, '').length >= 8);
}
