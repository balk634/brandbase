/** ₹1,08,000: Indian grouping, no paise. */
export const rupees = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
