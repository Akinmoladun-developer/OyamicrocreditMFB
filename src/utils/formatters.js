export const formatCurrency = (amount) => {
  if (amount >= 1000000) {
    return `₦${(amount / 1000000).toFixed(1)}M`;
  }
  if (amount >= 1000) {
    return `₦${(amount / 1000).toFixed(0)}K`;
  }
  return `₦${amount.toLocaleString()}`;
};

export const formatFullCurrency = (amount) => {
  return `₦${amount.toLocaleString("en-NG")}`;
};

export const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const formatPercent = (value) => `${value}%`;