export const INITIALS = "MB";

export function formatDocCode(invoice, initials = INITIALS) {
  const typeCode = invoice.type === "quote" ? "Q" : "I";
  const number = invoice.number || "0";

  // date is YYYY-MM-DD
  const y = String(invoice.date || "").slice(0, 4);
  const m = String(invoice.date || "").slice(5, 7);
  const d = String(invoice.date || "").slice(8, 10);

  const ddmmyyyy = `${d}${m}${y}`;

  return `${typeCode}-${number}-${ddmmyyyy}-${initials}`;
}
