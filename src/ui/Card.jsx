import React from "react";

export default function Card({
  children,
  variant = "default",
  className = "",
}) {
  let cardClasses =
    "rounded-lg overflow-hidden bg-white dark:bg-gray-800 shadow-md";

  const variants = {
    default: "",
    hover: "hover:shadow-lg transition-shadow duration-300",
    interactive:
      "hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
  };

  cardClasses = `${cardClasses} ${variants[variant]} ${className} `;
  return <div className={cardClasses}>{children}</div>;
}
