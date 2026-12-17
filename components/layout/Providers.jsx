"use client";

import { ThemeProvider } from "next-themes";

// Light and dark themes. The choice is saved, and "system" follows the OS setting.
export default function Providers({ children }) {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem storageKey="kyarise-theme">
      {children}
    </ThemeProvider>
  );
}
