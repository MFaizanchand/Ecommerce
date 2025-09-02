export function FormatMoney (amountcent) {
  return `$${(amountcent.priceCents / 100).toFixed(2)}`
}