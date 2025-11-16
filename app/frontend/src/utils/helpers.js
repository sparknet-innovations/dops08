/**
 * Formats a number as USD currency.
 * e.g., 149.99 -> "$149.99"
 * @param {number} price - The price to format.
 * @returns {string} A formatted price string.
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};