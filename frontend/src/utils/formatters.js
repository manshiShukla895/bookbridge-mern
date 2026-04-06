export const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount || 0);

export const formatDate = (date) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(date));

export const formatRelativeDate = (date) => {
  const now = new Date();
  const target = new Date(date);
  const diffInHours = Math.floor((now - target) / (1000 * 60 * 60));

  if (diffInHours < 24) {
    return `${Math.max(diffInHours, 1)}h ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) {
    return `${diffInDays}d ago`;
  }

  return formatDate(date);
};
