import React from "react";

export type TextVariant =
  | "h1"
  | "h2"
  | "h3"
  | "body"
  | "label"
  | "caption"
  | "price";

export type TextTone =
  | "default"
  | "secondary"
  | "muted"
  | "primary"
  | "magenta"
  | "success"
  | "white";

export interface TextProps {
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "label" | "div";
  variant?: TextVariant;
  tone?: TextTone;
  weight?: "normal" | "medium" | "semibold" | "bold" | "extrabold";
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<TextVariant, string> = {
  h1: "text-xl font-bold tracking-tight",
  h2: "text-base font-bold tracking-tight",
  h3: "text-sm font-semibold tracking-tight",
  body: "text-xs leading-relaxed",
  label: "text-xs font-semibold",
  caption: "text-[11px]",
  price: "text-sm font-bold",
};

const toneClasses: Record<TextTone, string> = {
  default: "text-ink",
  secondary: "text-ink-secondary",
  muted: "text-ink-muted",
  primary: "text-primary",
  magenta: "text-magenta",
  success: "text-brand-green",
  white: "text-white",
};

const weightClasses: Record<NonNullable<TextProps["weight"]>, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
  extrabold: "font-extrabold",
};

export function Text({
  as = "span",
  variant = "body",
  tone = "default",
  weight,
  className = "",
  children,
}: TextProps): React.ReactElement {
  const Component = as;
  const weightClass: string = weight ? weightClasses[weight] : "";

  return (
    <Component
      className={`font-sans ${variantClasses[variant]} ${toneClasses[tone]} ${weightClass} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
