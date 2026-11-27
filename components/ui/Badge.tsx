import React from "react";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "neutral" | "primary";
  dot?: boolean;
  className?: string;
}

export function Badge({
  children,
  variant = "success",
  dot = true,
  className = "",
}: BadgeProps): React.ReactElement {
  const variantStyles: Record<"success" | "neutral" | "primary", string> = {
    success: "bg-[#00A86B]/15 text-[#00A86B] border border-[#00A86B]/20",
    neutral: "bg-gray-100 text-gray-700 border border-gray-200",
    primary: "bg-blue-50 text-blue-600 border border-blue-200",
  };

  const dotColors: Record<"success" | "neutral" | "primary", string> = {
    success: "bg-[#00A86B]",
    neutral: "bg-gray-400",
    primary: "bg-blue-600",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium tracking-tight ${variantStyles[variant]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]} animate-pulse`} />}
      {children}
    </span>
  );
}
