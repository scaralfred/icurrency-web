// Il colore della banconota più comune di ogni valuta: la carta della pagina
// prende una tinta leggera di questo colore. Per le valute non elencate la
// tinta deriva dal codice (sempre la stessa per lo stesso codice).
export const NOTE_TINT = {
  EUR: "#e07a2f", USD: "#3f7a4e", GBP: "#6e4b8f", JPY: "#4a6fa5", THB: "#b83a3a",
  CHF: "#3f6fa0", AUD: "#d1a230", CAD: "#3e8a5a", NZD: "#3a7fb5", CNY: "#b5302e",
  INR: "#8a4a8a", KRW: "#4a8a5a", MYR: "#2f8a7a", SGD: "#3a63a8", HKD: "#b84a3a",
  IDR: "#b23a3a", VND: "#3a63a8", PHP: "#3a5fa8", MXN: "#3a63a8", BRL: "#3a63a8",
  TRY: "#3a63a8", AED: "#b84a3a", SAR: "#3a7fb5", QAR: "#8a4a8a", KWD: "#b5302e",
  BHD: "#b84a3a", OMR: "#3e8a5a", JOD: "#3e8a5a", EGP: "#8a5a3a", MAD: "#8a5a3a",
  ZAR: "#3a63a8", NGN: "#8a5a3a", KES: "#8a5a3a", GHS: "#3e8a5a", TWD: "#3a63a8",
  ARS: "#8a4a8a", CLP: "#8a4a8a", COP: "#8a4a8a", PEN: "#3a63a8", UYU: "#3e8a5a",
  SEK: "#3a63a8", NOK: "#3a63a8", DKK: "#d1a230", PLN: "#3e8a5a", CZK: "#3e8a5a",
  HUF: "#8a4a8a", RON: "#3a63a8", BGN: "#3e8a5a", ILS: "#e07a2f", RUB: "#b5302e",
  UAH: "#8a5a3a", KZT: "#3a63a8", GEL: "#8a4a8a", AMD: "#8a5a3a", AZN: "#3a63a8",
  UZS: "#3e8a5a", PKR: "#b84a3a", BDT: "#3e8a5a", LKR: "#8a4a8a", NPR: "#b84a3a",
  MMK: "#3e8a5a", KHR: "#8a5a3a", LAK: "#3a63a8", MOP: "#3a63a8", BND: "#3a63a8",
  ISK: "#3a63a8", HRK: "#3a63a8", RSD: "#8a4a8a", MKD: "#3e8a5a", ALL: "#3a63a8",
  BAM: "#8a4a8a", TND: "#3e8a5a", DZD: "#3a63a8", LBP: "#3a63a8", IQD: "#8a4a8a",
  IRR: "#3e8a5a", ETB: "#8a5a3a", TZS: "#3e8a5a", UGX: "#8a5a3a", RWF: "#3a63a8",
  MUR: "#3a63a8", MVR: "#3e8a5a", FJD: "#3a63a8", PGK: "#3e8a5a", XOF: "#3a63a8",
  XAF: "#3e8a5a", XCD: "#3a63a8", JMD: "#8a4a8a", TTD: "#b84a3a", DOP: "#3e8a5a",
  GTQ: "#3e8a5a", CRC: "#3a63a8", PAB: "#3f7a4e", BOB: "#8a4a8a", PYG: "#3e8a5a",
  BTC: "#e0862f", ETH: "#5a6fa8", USDT: "#2f8a7a", BNB: "#d1a230", SOL: "#8a4a8a",
  XRP: "#3a63a8", USDC: "#3a63a8", ADA: "#3a63a8", DOGE: "#d1a230", TRX: "#b5302e",
};

export function tintFor(code) {
  if (NOTE_TINT[code]) return NOTE_TINT[code];
  let h = 0;
  for (const ch of code) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return `hsl(${h} 38% 42%)`;
}
