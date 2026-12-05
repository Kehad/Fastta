/**
 * Centralized Design Tokens (Colors & Fonts)
 * All UI components reference these CSS variables so theme updates propagate globally.
 */
export const THEME_COLORS = {
  primary: "var(--color-primary)",
  primaryHover: "var(--color-primary-hover)",
  primaryLight: "var(--color-primary-light)",
  magenta: "var(--color-magenta)",
  magentaHover: "var(--color-magenta-hover)",
  success: "var(--color-success)",
  successLight: "var(--color-success-light)",
  warning: "var(--color-warning)",
  dark: "var(--color-dark)",
  bgPage: "var(--color-bg-page)",
  bgSurface: "var(--color-bg-surface)",
  bgMuted: "var(--color-bg-muted)",
  textPrimary: "var(--color-text-primary)",
  textSecondary: "var(--color-text-secondary)",
  textMuted: "var(--color-text-muted)",
  border: "var(--color-border)",
  overlay: "var(--color-overlay)",
} as const;

export const THEME_FONTS = {
  sans: "var(--font-sans)",
} as const;

export type ThemeColorKey = keyof typeof THEME_COLORS;
export type ThemeFontKey = keyof typeof THEME_FONTS;
