export function formatCurrency(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) throw new TypeError("Currency amount must be a finite number.");
  return `$${value.toFixed(2)}`;
}
