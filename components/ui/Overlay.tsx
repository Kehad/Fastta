import React from "react";

export interface OverlayProps {
  isOpen: boolean;
  onClose?: () => void;
  align?: "center" | "bottom";
  blur?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function Overlay({
  isOpen,
  onClose,
  align = "center",
  blur = true,
  className = "",
  children,
}: OverlayProps): React.ReactElement | null {
  if (!isOpen) return null;

  const alignClass: string =
    align === "bottom"
      ? "items-end justify-center"
      : "items-center justify-center p-4";

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (e.target === e.currentTarget && onClose) {
      onClose();
    }
  };

  return (
    <div
      onClick={handleBackdropClick}
      className={`fixed inset-0 z-50 flex ${alignClass} bg-black/65 ${
        blur ? "backdrop-blur-xs" : ""
      } transition-opacity animate-in fade-in duration-200 ${className}`}
    >
      {children}
    </div>
  );
}
