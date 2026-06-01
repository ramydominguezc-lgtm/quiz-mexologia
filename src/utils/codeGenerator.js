// Generador de código de canje MEXO-XXXX-XXXX
// Sin I, O, 0, 1 para evitar ambigüedad visual

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function segment() {
  return Array.from({ length: 4 }, () =>
    CHARS[Math.floor(Math.random() * CHARS.length)]
  ).join("");
}

export function generateCanjeCode() {
  return `MEXO-${segment()}-${segment()}`;
}

export function getExpiryDate() {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
