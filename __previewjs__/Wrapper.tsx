import React from "react";
import "../styles/globals.css";

export interface WrapperProps {
  children: React.ReactNode;
}

export function Wrapper({ children }: WrapperProps): React.ReactElement {
  return <div className="p-4 bg-white min-h-screen">{children}</div>;
}
