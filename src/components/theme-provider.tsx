"use client";

import * as React from "react";

interface ThemeProviderProps {
  children: React.ReactNode;
  attribute?: string;
  defaultTheme?: string;
  enableSystem?: boolean;
}

const ThemeContext = React.createContext<{
  theme: string;
  setTheme: (t: string) => void;
}>({ theme: "light", setTheme: () => {} });

export function ThemeProvider({
  children,
  defaultTheme = "light",
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState(defaultTheme);

  React.useEffect(() => {
    const stored = localStorage.getItem("applymate-theme");
    if (stored) setThemeState(stored);
  }, []);

  const setTheme = (t: string) => {
    setThemeState(t);
    localStorage.setItem("applymate-theme", t);
    document.documentElement.classList.toggle("dark", t === "dark");
  };

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return React.useContext(ThemeContext);
}
