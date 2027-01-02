/**
 * Parse a typed amount in either notation: "1,234.50", "1.234,50", "10,50".
 *
 * Self-contained on purpose: the build inlines its source into every pair page.
 */
export function parseAmount(text) {
  const clean = String(text).replace(/[^0-9.,]/g, "");
  const decimalAt = Math.max(clean.lastIndexOf("."), clean.lastIndexOf(","));
  if (decimalAt < 0) return Number(clean) || 0;

  const separator = clean[decimalAt];
  const other = separator === "." ? "," : ".";
  const repeated = clean.indexOf(separator) !== decimalAt;
  // A lone comma before exactly three digits ("1,000") is a thousands separator.
  const lonelyThousands = separator === "," && !clean.includes(other) && /^[1-9]\d{0,2},\d{3}$/.test(clean);
  if (repeated || lonelyThousands) return Number(clean.replace(/[.,]/g, "")) || 0;

  const whole = clean.slice(0, decimalAt).replace(/[.,]/g, "");
  return Number(`${whole}.${clean.slice(decimalAt + 1)}`) || 0;
}
