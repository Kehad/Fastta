import React from "react";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "magenta";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  loadingText,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps): React.ReactElement {
  const base: string =
    "inline-flex items-center justify-center gap-2 font-sans font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none rounded-xl cursor-pointer";

  const sizeStyles: Record<"sm" | "md" | "lg", string> = {
    sm: "text-xs px-3 py-1.5 h-8",
    md: "text-sm px-4 py-2.5 h-10",
    lg: "text-sm px-6 py-3.5 h-12 font-bold",
  };

  const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary: "bg-primary hover:bg-primary-hover text-white shadow-sm shadow-primary/20",
    magenta: "bg-magenta hover:bg-magenta-hover text-white shadow-sm shadow-magenta/25",
    secondary: "bg-surface-muted hover:bg-gray-200 text-ink",
    outline: "border border-brand-border hover:bg-gray-50 text-ink-secondary bg-surface",
    ghost: "hover:bg-surface-muted text-ink-secondary",
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={`${base} ${sizeStyles[size]} ${variantStyles[variant]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
      <span>{isLoading && loadingText ? loadingText : children}</span>
    </button>
  );
}
