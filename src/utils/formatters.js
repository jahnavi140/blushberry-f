export const formatCurrency = (amount) => {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
};

export const calculateDiscountPercent = (price, originalPrice) => {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

export const generateOrderId = () => {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `BB-${num}`;
};
