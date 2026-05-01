import { createTheme } from "@mui/material";

export const systemThemes = {
  fontFamily: "var(--font-noto-sans-thai), sans-serif",
  colors: {
    background: "#f3f4f6",
    border: "#e5e7eb",
    info: "#0284c7",
    link: "#2563eb",
    primary: "#3b82f6",
    primaryDark: "#1e3a8a",
    sidebarHover: "rgba(59, 130, 246, 0.16)",
    surfaceMuted: "#f3f4f6",
    text: {
      primary: "#111827",
      heading: "#1f2937",
      secondary: "#4b5563",
      inverse: "#eff6ff",
    },
    tableHover: "#f9fafb",
  },
  layout: {
    collapsedDrawerWidth: 72,
    drawerWidth: 240,
    mainPadding: 3,
    pageMinHeight: "calc(100vh - 48px)",
  },
  radius: {
    sm: 1,
    md: 2,
  },
  shadow: {
    card: "0 1px 2px rgba(15, 23, 42, 0.04)",
  },
} as const;

export const appTheme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: systemThemes.colors.background,
      paper: systemThemes.colors.background,
    },
    primary: {
      main: systemThemes.colors.primary,
      dark: systemThemes.colors.primaryDark,
    },
    text: {
      primary: systemThemes.colors.text.primary,
      secondary: systemThemes.colors.text.secondary,
    },
  },
  typography: {
    fontFamily: systemThemes.fontFamily,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: "none",
          fontWeight: 600,
          textTransform: "none",
          "&:active": {
            boxShadow: "none",
          },
          "&:hover": {
            boxShadow: "none",
          },
        },
        contained: {
          backgroundColor: systemThemes.colors.primaryDark,
          color: systemThemes.colors.text.inverse,
          "&:hover": {
            backgroundColor: systemThemes.colors.primaryDark,
          },
        },
        outlined: {
          borderColor: "#4b5563",
          color: "#374151",
          "&:hover": {
            backgroundColor: "rgba(75, 85, 99, 0.08)",
            borderColor: "#374151",
          },
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: systemThemes.colors.background,
          fontFamily: systemThemes.fontFamily,
        },
      },
    },
  },
});
