"use client";

import { CssBaseline, ThemeProvider } from "@mui/material";
import { appTheme } from "./designSystem";

export default function AppThemeProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
