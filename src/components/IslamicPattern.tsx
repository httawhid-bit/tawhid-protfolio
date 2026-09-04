import React from "react";

interface IslamicPatternProps {
  className?: string;
  variant?: "star" | "grid" | "medallion";
  opacity?: string;
}

export const IslamicPattern: React.FC<IslamicPatternProps> = ({
  className = "",
  variant = "star",
  opacity = "opacity-[0.035] dark:opacity-[0.04]",
}) => {
  if (variant === "medallion") {
    return (
      <div
        className={`pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden ${opacity} ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 400 400"
          className="w-[500px] h-[500px] max-w-none text-emerald-600 dark:text-emerald-400 stroke-current fill-none"
          strokeWidth="1"
        >
          {/* 8-pointed star rosette */}
          <rect x="100" y="100" width="200" height="200" transform="rotate(0 200 200)" />
          <rect x="100" y="100" width="200" height="200" transform="rotate(45 200 200)" />
          <circle cx="200" cy="200" r="141.4" strokeDasharray="3 3" />
          <circle cx="200" cy="200" r="100" />
          <circle cx="200" cy="200" r="50" />
          <polygon points="200,60 230,170 340,200 230,230 200,340 170,230 60,200 170,170" />
          <polygon
            points="200,60 230,170 340,200 230,230 200,340 170,230 60,200 170,170"
            transform="rotate(45 200 200)"
          />
        </svg>
      </div>
    );
  }

  // Seamless subtle repeating geometric background
  return (
    <div
      className={`pointer-events-none select-none absolute inset-0 bg-repeat ${opacity} ${className}`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%2310b981' stroke-width='0.75' stroke-opacity='0.6'%3E%3Cpath d='M0 0l40 40M80 0L40 40M0 80l40-40M80 80L40 40'/%3E%3Crect x='20' y='20' width='40' height='40'/%3E%3Crect x='20' y='20' width='40' height='40' transform='rotate(45 40 40)'/%3E%3Ccircle cx='40' cy='40' r='14'/%3E%3Ccircle cx='40' cy='40' r='6'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: "64px 64px",
      }}
      aria-hidden="true"
    />
  );
};
