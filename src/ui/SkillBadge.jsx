import React from "react";
import { FaStar } from "react-icons/fa";

export default function SkillBadge({
  name,
  icon,
  level = 3, 
  size = "md", 
}) {
  const sizes = {
    sm: "text-xs py-1 px-2",
    md: "text-sm py-2 px-3",
    lg: "text-base py-3 px-4",
  };
  return (
    <div
      className={`inline-flex items-center rounded-full bg-gray-100 dark:bg-gray-700 ${sizes[size]} m-1`}
    >
      <span className="text-dark dark:text-light mr-2">{icon}</span>
      <span className="font-medium text-dark dark:text-light">{name}</span>

      {/* Indicador de nivel (opcional) */}
      {level > 0 && (
        <div className="ml-2 flex">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={`h-3 w-3 ${i < level ? "text-accent" : "text-gray-300 dark:text-gray-600"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
