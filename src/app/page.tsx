"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { MainView } from "@/components/MainView";
import { Header } from "@/components/layout/Header";
import { 
  defaultColorScheme, 
  variableMaker, 
  ColorScheme 
} from "@/lib/color-system";
import { 
  flattenToCss, 
  generateCss, 
  downloadFile, 
  flattenTokensForCsv, 
  generateCSV 
} from "@/lib/export-utils";

export default function Home() {
  const [colorScheme, setColorScheme] = useState<ColorScheme>(defaultColorScheme);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  // Compute the result whenever colorScheme changes
  const result = useMemo(() => {
    try {
      return variableMaker(colorScheme);
    } catch (err) {
      console.error("Evaluation error:", err);
      return null;
    }
  }, [colorScheme]);

  // Update theme data attribute for CSS variables
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  if (!result) return <div>Loading...</div>;

  const handleExportCss = () => {
    const cssVars = flattenToCss(result);
    const cssContent = generateCss(cssVars);
    downloadFile(cssContent, "tokens.css", "text/css");
  };

  const handleExportCsv = () => {
    const csvData = flattenTokensForCsv(result);
    const csvContent = generateCSV(csvData);
    downloadFile(csvContent, "tokens.csv", "text/csv");
  };

  const handleExportConfig = () => {
    const jsonContent = JSON.stringify(colorScheme, null, 2);
    downloadFile(jsonContent, `color-scheme-${colorScheme.name}.json`, "application/json");
  };

  const handleImportConfig = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (re) => {
      try {
        const imported = JSON.parse(re.target?.result as string);
        setColorScheme(imported);
      } catch (err) {
        alert("Failed to parse config file");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div 
      className={`flex flex-col h-screen overflow-hidden p-4 gap-4 transition-all duration-300`}
    >
      <Header 
        systemName={colorScheme.name}
        isSidebarVisible={isSidebarVisible}
        onToggleSidebar={() => setIsSidebarVisible(!isSidebarVisible)}
        onExportCss={handleExportCss}
        onExportCsv={handleExportCsv}
        onExportConfig={handleExportConfig}
        onImportConfig={handleImportConfig}
      />

      <div 
        className={`grid gap-4 flex-1 min-h-0 transition-[grid-template-columns] duration-300 ease-in-out ${
          isSidebarVisible ? "grid-cols-[360px_1fr]" : "grid-cols-[0px_1fr]"
        }`}
      >
        {isSidebarVisible && (
          <Sidebar 
            colorScheme={colorScheme} 
            onUpdate={setColorScheme} 
          />
        )}
        <MainView 
          result={result} 
          theme={theme} 
          onThemeToggle={setTheme} 
        />
      </div>
    </div>
  );
}
