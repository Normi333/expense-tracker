export const getCategoryIcon = (category: string): string => {
  const icons: { [key: string]: string } = {
    // Expense Categories
    Food: "🍽️",
    Transport: "🚌",
    Shopping: "🛍️",
    Bills: "💡",
    Entertainment: "🎭",
    Other: "📦",

    // Income Categories
    Salary: "💼",
    Freelance: "💻",
    Business: "🏢",
    Investment: "📈",
    Gift: "🎁",
  };

  return icons[category] || "📦";
};

export const getCategoryColor = (category: string): string => {
  const colors: { [key: string]: string } = {
    // Expense Categories
    Food: "#FF6B6B",
    Transport: "#4ECDC4",
    Shopping: "#45B7D1",
    Bills: "#F39C12",
    Entertainment: "#9B59B6",
    Other: "#95A5A6",

    // Income Categories
    Salary: "#27AE60",
    Freelance: "#3498DB",
    Business: "#E67E22",
    Investment: "#2ECC71",
    Gift: "#E91E63",
  };

  return colors[category] || "#95A5A6";
};
