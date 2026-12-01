export const formatNaira = (amount) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(Number(amount) || 0);
export const ORDER_STAGES = ['Order Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];
