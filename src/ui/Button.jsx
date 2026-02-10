import React from "react";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  fullWidth = false,
  onClick,
}) {
  let buttonClasses =
    "font-bold rounded transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary: "bg-primary hover:bg-primary/90 text-white focus:ring-primary",
    secondary:
      "bg-transparent hover:bg-secondary text-secondary hover:text-white border border-secondary focus:ring-secondary",
    accent: "bg-accent hover:bg-accent/90 text-white focus:ring-accent",
    outline:
      "bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 text-dark dark:text-light border border-gray-300 dark:border-gray-700 focus:ring-gray-300 dark:focus:ring-gray-700",
  };
  const sizes = {
    sm: "py-1 px-3 text-sm",
    md: "py-2 px-4 text-base",
    lg: "py-3 px-6 text-lg",
  };
  // Ancho completo
  const width = fullWidth ? "w-full" : "";
  // Combinar clases
  buttonClasses = `${buttonClasses} ${variants[variant]} ${sizes[size]} ${width}`;

  return (
    <button type={type} className={buttonClasses} onClick={onClick}>
      {children}
    </button>
  );
}
