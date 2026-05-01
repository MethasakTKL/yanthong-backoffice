import { createTheme } from "@mui/material";

export const designTokens = {
  fontFamily: "var(--font-noto-sans-thai), sans-serif",
  colors: {
    background: "#fffaf2",
    border: "#ead8c1",
    link: "#9a573f",
    primary: "#a96049",
    primaryDark: "#4b2a22",
    sidebarHover: "rgba(246, 217, 135, 0.16)",
    surfaceMuted: "#f7efe3",
    text: {
      primary: "#2d1f19",
      heading: "#3b2a22",
      secondary: "#6b5a4f",
      inverse: "#fff8e6",
    },
    tableHover: "#fff4e5",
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
      default: designTokens.colors.background,
      paper: designTokens.colors.background,
    },
    primary: {
      main: designTokens.colors.primary,
      dark: designTokens.colors.primaryDark,
    },
    text: {
      primary: designTokens.colors.text.primary,
      secondary: designTokens.colors.text.secondary,
    },
  },
  typography: {
    fontFamily: designTokens.fontFamily,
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
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: designTokens.colors.background,
          fontFamily: designTokens.fontFamily,
        },
      },
    },
  },
});

export const layoutStyles = {
  appShell: {
    bgcolor: designTokens.colors.background,
    display: "flex",
    minHeight: "100vh",
  },
  blankPage: {
    bgcolor: designTokens.colors.background,
    minHeight: "100vh",
  },
  main: {
    bgcolor: designTokens.colors.background,
    color: "text.primary",
    flexGrow: 1,
    p: designTokens.layout.mainPadding,
  },
  page: {
    bgcolor: designTokens.colors.background,
    display: "flex",
    flexDirection: "column",
    minHeight: designTokens.layout.pageMinHeight,
    width: "100%",
  },
  pageHeader: {
    alignItems: "center",
    display: "flex",
    justifyContent: "space-between",
    mb: 2,
  },
} as const;

export const loginStyles = {
  page: {
    alignItems: "center",
    bgcolor: designTokens.colors.surfaceMuted,
    display: "flex",
    justifyContent: "center",
    minHeight: "100vh",
    p: 3,
  },
  card: {
    borderColor: designTokens.colors.border,
    borderRadius: designTokens.radius.md,
    boxShadow: "none",
    maxWidth: 420,
    p: 4,
    width: "100%",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    mt: 3,
  },
} as const;

export const profileStyles = {
  card: {
    borderColor: designTokens.colors.border,
    borderRadius: designTokens.radius.md,
    boxShadow: designTokens.shadow.card,
    maxWidth: 720,
    p: 3,
  },
  header: {
    alignItems: "center",
    display: "flex",
    gap: 2,
    mb: 3,
  },
  avatar: {
    bgcolor: designTokens.colors.primary,
    color: designTokens.colors.text.inverse,
    fontSize: 24,
    fontWeight: 700,
    height: 72,
    width: 72,
  },
  detailGrid: {
    display: "grid",
    gap: 2,
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
  detailItem: {
    border: `1px solid ${designTokens.colors.border}`,
    borderRadius: designTokens.radius.sm,
    p: 2,
  },
} as const;

export const dashboardStyles = {
  summaryGrid: {
    display: "grid",
    gap: 2,
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    mb: 3,
  },
  summaryCard: {
    borderColor: designTokens.colors.border,
    borderRadius: designTokens.radius.md,
    boxShadow: designTokens.shadow.card,
    p: 2.5,
  },
  contentGrid: {
    display: "grid",
    flex: 1,
    gap: 2,
    gridTemplateColumns: "2fr 1fr",
    minHeight: 0,
  },
  panel: {
    borderColor: designTokens.colors.border,
    borderRadius: designTokens.radius.md,
    boxShadow: designTokens.shadow.card,
    p: 2.5,
  },
  listItem: {
    alignItems: "center",
    borderBottom: `1px solid ${designTokens.colors.border}`,
    display: "flex",
    justifyContent: "space-between",
    py: 1.5,
    "&:last-child": {
      borderBottom: 0,
    },
  },
} as const;

export const sidebarStyles = {
  drawer: {
    flexShrink: 0,
    transition: "width 200ms ease",
    width: designTokens.layout.drawerWidth,
    "& .MuiDrawer-paper": {
      bgcolor: designTokens.colors.primaryDark,
      boxSizing: "border-box",
      color: designTokens.colors.text.inverse,
      display: "flex",
      flexDirection: "column",
      overflow: "visible",
      position: "relative",
      transition: "width 200ms ease",
      width: designTokens.layout.drawerWidth,
    },
  },
  drawerCollapsed: {
    flexShrink: 0,
    transition: "width 200ms ease",
    width: designTokens.layout.collapsedDrawerWidth,
    "& .MuiDrawer-paper": {
      bgcolor: designTokens.colors.primaryDark,
      boxSizing: "border-box",
      color: designTokens.colors.text.inverse,
      display: "flex",
      flexDirection: "column",
      overflow: "visible",
      position: "relative",
      transition: "width 200ms ease",
      width: designTokens.layout.collapsedDrawerWidth,
    },
  },
  toolbar: {
    gap: 1,
    justifyContent: "flex-start",
    px: 2,
  },
  toolbarCollapsed: {
    justifyContent: "center",
    px: 1,
  },
  brand: {
    alignItems: "center",
    display: "flex",
    gap: 1,
    minWidth: 0,
  },
  brandLogo: {
    borderRadius: 1,
    flexShrink: 0,
    height: 32,
    objectFit: "cover",
    width: 32,
  },
  brandNameCollapsed: {
    display: "none",
  },
  toggleButton: {
    bgcolor: designTokens.colors.surfaceMuted,
    border: `1px solid ${designTokens.colors.border}`,
    color: designTokens.colors.primary,
    height: 28,
    position: "absolute",
    right: -14,
    top: 24,
    width: 28,
    zIndex: 2,
    "& .MuiSvgIcon-root": {
      fontSize: 18,
    },
    "&:hover": {
      bgcolor: designTokens.colors.background,
      borderColor: designTokens.colors.primary,
    },
  },
  navList: {
    flexGrow: 1,
  },
  navIcon: {
    color: designTokens.colors.text.inverse,
    fontSize: 13,
    fontWeight: 700,
    justifyContent: "center",
    minWidth: 32,
  },
  navItem: {
    borderRadius: designTokens.radius.sm,
    color: designTokens.colors.text.inverse,
    mb: 0.5,
    mx: 1,
    "&.Mui-selected": {
      bgcolor: designTokens.colors.primary,
    },
    "&.Mui-selected:hover": {
      bgcolor: designTokens.colors.primary,
    },
    "&:hover": {
      bgcolor: designTokens.colors.sidebarHover,
    },
  },
  navItemCollapsed: {
    justifyContent: "center",
    px: 1,
  },
  subNavItem: {
    borderRadius: designTokens.radius.sm,
    color: designTokens.colors.text.inverse,
    mb: 0.5,
    mx: 1,
    pl: 4,
    "&.Mui-selected": {
      bgcolor: designTokens.colors.primary,
    },
    "&.Mui-selected:hover": {
      bgcolor: designTokens.colors.primary,
    },
    "&:hover": {
      bgcolor: designTokens.colors.sidebarHover,
    },
  },
  userButton: {
    alignItems: "center",
    background: "transparent",
    border: 0,
    borderRadius: designTokens.radius.sm,
    color: designTokens.colors.text.inverse,
    cursor: "pointer",
    display: "flex",
    gap: 1.25,
    m: 1,
    p: 1.25,
    textAlign: "left",
    width: "auto",
    "&:hover": {
      bgcolor: designTokens.colors.sidebarHover,
    },
  },
  userButtonCollapsed: {
    justifyContent: "center",
    p: 1,
  },
  userAvatar: {
    bgcolor: designTokens.colors.primary,
    color: designTokens.colors.text.inverse,
    height: 36,
    width: 36,
  },
  userMenuPaper: {
    minWidth: 180,
  },
} as const;

export const tableStyles = {
  card: {
    borderColor: designTokens.colors.border,
    borderRadius: designTokens.radius.md,
    boxShadow: designTokens.shadow.card,
    display: "flex",
    flex: 1,
    flexDirection: "column",
    minHeight: 0,
    overflow: "hidden",
    position: "relative",
    width: "100%",
  },
  headerCell: {
    bgcolor: designTokens.colors.surfaceMuted,
    color: designTokens.colors.text.heading,
    fontSize: 13,
    fontWeight: 600,
    py: 1.25,
  },
  bodyCell: {
    color: designTokens.colors.text.secondary,
    fontSize: 13,
    py: 1.25,
  },
  row: {
    "&:last-child td": { borderBottom: 0 },
    "&:hover": { bgcolor: designTokens.colors.tableHover },
  },
  pagination: {
    borderTop: `1px solid ${designTokens.colors.border}`,
    color: designTokens.colors.text.secondary,
    flexShrink: 0,
    ".MuiTablePagination-displayedRows": {
      mx: 2,
    },
    ".MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows": {
      fontSize: 13,
    },
  },
  paginationMenuPaper: {
    border: `1px solid ${designTokens.colors.border}`,
    boxShadow: "0 4px 12px rgba(45, 31, 25, 0.12)",
  },
  recordCount: {
    bottom: 16,
    color: designTokens.colors.text.secondary,
    fontSize: 13,
    left: 16,
    position: "absolute",
  },
} as const;
