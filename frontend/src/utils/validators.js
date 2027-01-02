export function isValidCustomerName(value) {
  return typeof value === "string" && value.trim().length > 0 && value.trim().length <= 80;
}
