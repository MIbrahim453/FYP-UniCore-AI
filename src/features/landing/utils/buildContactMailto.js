/** Builds a mailto: URL so the visitor's own mail client sends the enquiry. */
export function buildContactMailto(recipient, values) {
  const subject = `UniCore enquiry — ${values.institution}`;
  const body = [
    `Name: ${values.fullName}`,
    `Email: ${values.email}`,
    `Institution: ${values.institution}`,
    `Role: ${values.role}`,
    '',
    values.message,
  ].join('\n');

  return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
