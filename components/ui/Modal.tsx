import React from "react";
import { Overlay } from "./Overlay";

export interface ModalProps {
  isOpen: boolean;
  onClose?: () => void;
  variant?: "bottom-sheet" | "center";
  showHandle?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  variant = "center",
  showHandle = variant === "bottom-sheet",
  className = "",
  children,
}: ModalProps): React.ReactElement | null {
  if (!isOpen) return null;

  const containerClass: string =
    variant === "bottom-sheet"
      ? "w-full max-w-md bg-surface rounded-t-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-6 duration-200"
      : "w-full max-w-sm bg-surface rounded-3xl p-6 shadow-2xl animate-in zoom-in-95 duration-200 text-ink";

  return (
    <Overlay
      isOpen={isOpen}
      onClose={onClose}
      align={variant === "bottom-sheet" ? "bottom" : "center"}
    >
      <div className={`${containerClass} ${className}`}>
        {showHandle && (
          <div className="w-10 h-1 bg-brand-border rounded-full mx-auto mb-4" />
        )}
        {children}
      </div>
    </Overlay>
  );
}
