"use client";

import { useEffect, useState } from "react";

export default function InstallAppButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  if (isInstalled || !deferredPrompt) return null;

  return (
    <button 
      onClick={async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setDeferredPrompt(null);
        }
      }}
      style={{
        display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
        borderRadius: 10, background: "var(--color-brand-light)", textDecoration: "none",
        border: "1px solid #E5DEFF", transition: "background 0.12s", cursor: "pointer", width: "100%", textAlign: "left"
      }}
    >
      <span style={{ fontSize: 18 }}>📱</span>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--color-brand)" }}>Install KDS App</div>
        <div style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>Get the standalone widget</div>
      </div>
    </button>
  );
}
