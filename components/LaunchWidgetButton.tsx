"use client";

export default function LaunchWidgetButton() {
  return (
    <button 
      onClick={() => {
        const w = 450;
        const h = 600;
        const left = window.screen.width - w; // Open on the right side
        const top = 0;
        window.open("/widget", "KDS Widget", `width=${w},height=${h},top=${top},left=${left},resizable=yes,scrollbars=yes`);
      }}
      className="px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors"
      style={{ background: "var(--color-brand-light)", color: "var(--color-brand)", border: "1px solid #E5DEFF" }}
    >
      <span>📱</span> Launch KDS Widget
    </button>
  );
}
