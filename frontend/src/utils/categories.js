export const CATEGORIES = [
  "Food & Dining",
  "Groceries",
  "Shopping",
  "Transport",
  "Utilities",
  "Rent",
  "Entertainment",
  "Health",
  "Education",
  "Transfer",
  "Salary",
  "Other",
];

export const CATEGORY_COLORS = {
  "Food & Dining": "#ff9f5b",
  Groceries: "#00d9a3",
  Shopping: "#8b7cf6",
  Transport: "#4fb3f9",
  Utilities: "#f5a623",
  Rent: "#ff5d73",
  Entertainment: "#e879f9",
  Health: "#34d399",
  Education: "#60a5fa",
  Transfer: "#9aa6c4",
  Salary: "#1fe6b3",
  Other: "#6b7594",
};

export function categoryEmoji(category) {
  const map = {
    "Food & Dining": "🍔",
    Groceries: "🛒",
    Shopping: "🛍️",
    Transport: "🚕",
    Utilities: "💡",
    Rent: "🏠",
    Entertainment: "🎬",
    Health: "🩺",
    Education: "📚",
    Transfer: "🔁",
    Salary: "💰",
    Other: "📦",
  };
  return map[category] || "💳";
}
