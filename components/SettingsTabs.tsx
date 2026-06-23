"use client";

import { useState } from "react";

export interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface SettingsTabsProps {
  tabs: Tab[];
}

export default function SettingsTabs({ tabs }: SettingsTabsProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);

  return (
    <div>
      {/* Tab Header Container */}
      <div style={{
        display: "flex",
        background: "#EAEAEA",
        borderRadius: "999px",
        padding: "4px",
        marginBottom: "32px",
        overflowX: "auto",
        scrollbarWidth: "none", // Hide scrollbar for Firefox
        msOverflowStyle: "none",  // Hide scrollbar for IE/Edge
      }}>
        <style dangerouslySetInnerHTML={{ __html: `
          .settings-tabs-container::-webkit-scrollbar { display: none; }
        `}} />
        <div className="settings-tabs-container" style={{ display: "flex", width: "100%", gap: "4px" }}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  flex: "1 1 auto",
                  padding: "10px 24px",
                  borderRadius: "999px",
                  border: "none",
                  background: isActive ? "var(--color-brand)" : "transparent",
                  color: isActive ? "white" : "#888",
                  fontWeight: isActive ? 600 : 500,
                  fontSize: "14px",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s ease"
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Content */}
      <div style={{ animation: "fadeIn 0.3s ease" }}>
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(5px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}} />
        {tabs.find((t) => t.id === activeTab)?.content}
      </div>
    </div>
  );
}
