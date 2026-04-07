"use client";

import React, { useState } from "react";
import { ProcessingResult } from "@/lib/color-system";
import { RawPanel } from "./RawPanel";
import { ThemePanel } from "./ThemePanel";

type MainViewProps = {
  result: ProcessingResult;
  theme: "light" | "dark";
  onThemeToggle: (newTheme: "light" | "dark") => void;
};

export function MainView({ result, theme, onThemeToggle }: MainViewProps) {
  const [activeTab, setActiveTab] = useState<"raw" | "light" | "dark">("raw");

  const handleTabChange = (tab: "raw" | "light" | "dark") => {
    setActiveTab(tab);
    if (tab === "dark") onThemeToggle("dark");
    else onThemeToggle("light");
  };

  return (
    <main className="main-body custom-scrollbar">
      <div className="tabs-navigation">
        <button
          className={`tab-btn ${activeTab === "raw" ? "active" : ""}`}
          onClick={() => handleTabChange("raw")}
        >
          Raw Colors
        </button>
        <button
          className={`tab-btn ${activeTab === "light" ? "active" : ""}`}
          onClick={() => handleTabChange("light")}
        >
          Light Theme
        </button>
        <button
          className={`tab-btn ${activeTab === "dark" ? "active" : ""}`}
          onClick={() => handleTabChange("dark")}
        >
          Dark Theme
        </button>
      </div>

      <div className="tabs-content-container">
        {activeTab === "raw" && <RawPanel result={result} />}
        {activeTab === "light" && <ThemePanel result={result} theme="light" />}
        {activeTab === "dark" && <ThemePanel result={result} theme="dark" />}
      </div>

      <style jsx>{`
        .main-body {
          border-radius: 16px;
          overflow: hidden;
          padding: 2rem;
          overflow-y: auto;
          background-color: var(--bg-main);
          height: 100%;
          border: 1px solid var(--border-light);
        }
        .tabs-navigation {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          position: sticky;
          top: 0;
          background-color: var(--bg-main);
          z-index: 10;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-light);
        }
        .tab-btn {
          padding: 0.75rem 1.5rem;
          background: none;
          border: none;
          font-weight: 700;
          color: var(--text-muted);
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.2s ease;
        }
        .tab-btn:hover {
          background-color: var(--bg-hover);
        }
        .tab-btn.active {
          background-color: var(--accent-primary);
          color: white;
        }
      `}</style>
    </main>
  );
}
