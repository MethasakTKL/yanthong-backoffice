"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import PaidOutlinedIcon from "@mui/icons-material/PaidOutlined";
import PointOfSaleOutlinedIcon from "@mui/icons-material/PointOfSaleOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import {
  Avatar,
  Box,
  Collapse,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
  Toolbar,
  Typography,
} from "@mui/material";
import { systemThemes } from "../designSystem";

const saleMenuItems = [
  {
    icon: RequestQuoteOutlinedIcon,
    label: "ใบคำสั่งซื้อ",
    href: "/sale-report/sale-1",
  },
  {
    icon: ReceiptLongOutlinedIcon,
    label: "ใบแจ้งหนี้",
    href: "/sale-report/sale-2",
  },
  {
    icon: PaidOutlinedIcon,
    label: "ใบเสร็จรับเงิน",
    href: "/sale-report/sale-3",
  },
];

const saleNavigationGroup = {
  type: "group",
  id: "sale",
  icon: PointOfSaleOutlinedIcon,
  label: "การซื้อขาย",
  href: "/sale-report",
  activePath: "/sale-report",
  children: saleMenuItems,
} as const;

const navigationItems = [
  {
    type: "link",
    icon: DashboardOutlinedIcon,
    label: "Home",
    href: "/",
  },
  saleNavigationGroup,
] as const;

const loggedInUser = {
  name: "Admin User",
  role: "ผู้ดูแลระบบ",
  initials: "AU",
};

export default function Sidebar({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const [openMenuIds, setOpenMenuIds] = useState(() =>
    navigationItems
      .filter(
        (item) => item.type === "group" && pathname.startsWith(item.activePath),
      )
      .map((item) => (item as { id: string }).id),
  );
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState<HTMLElement | null>(
    null,
  );
  const isUserMenuOpen = Boolean(userMenuAnchor);

  const toggleMenuGroup = (id: string) => {
    setOpenMenuIds((current) =>
      current.includes(id)
        ? current.filter((currentId) => currentId !== id)
        : [...current, id],
    );
  };

  if (pathname === "/login") {
    return (
      <Box
        sx={{
          bgcolor: systemThemes.colors.background,
          minHeight: "100vh",
        }}
      >
        {children}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        bgcolor: systemThemes.colors.background,
        display: "flex",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <Drawer
        variant="permanent"
        sx={{
          flexShrink: 0,
          transition: "width 200ms ease",
          width: isCollapsed
            ? systemThemes.layout.collapsedDrawerWidth
            : systemThemes.layout.drawerWidth,
          "& .MuiDrawer-paper": {
            bgcolor: systemThemes.colors.primaryDark,
            boxSizing: "border-box",
            color: systemThemes.colors.text.inverse,
            display: "flex",
            flexDirection: "column",
            height: "100vh",
            overflow: "visible",
            position: "sticky",
            top: 0,
            transition: "width 200ms ease",
            width: isCollapsed
              ? systemThemes.layout.collapsedDrawerWidth
              : systemThemes.layout.drawerWidth,
          },
        }}
      >
        <Toolbar
          sx={[
            {
              gap: 1,
              justifyContent: "flex-start",
              px: 2,
            },
            isCollapsed && {
              justifyContent: "center",
              px: 1,
            },
          ]}
        >
          <Box
            sx={{
              alignItems: "center",
              display: "flex",
              gap: 1,
              minWidth: 0,
            }}
          >
            <Box
              component="img"
              src="/image/icon.jpg"
              alt="YANTHONG logo"
              sx={{
                borderRadius: 1,
                flexShrink: 0,
                height: 32,
                objectFit: "cover",
                width: 32,
              }}
            />
            <Typography
              variant="body1"
              noWrap
              sx={isCollapsed ? { display: "none" } : undefined}
            >
              YANTHONG
            </Typography>
          </Box>
        </Toolbar>

        <Tooltip title={isCollapsed ? "ขยายเมนู" : "ย่อเมนู"} placement="right">
          <IconButton
            aria-label={isCollapsed ? "ขยาย sidebar" : "ย่อ sidebar"}
            onClick={() => setIsCollapsed((current) => !current)}
            size="small"
            sx={{
              bgcolor: systemThemes.colors.surfaceMuted,
              border: `1px solid ${systemThemes.colors.border}`,
              color: systemThemes.colors.primary,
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
                bgcolor: systemThemes.colors.background,
                borderColor: systemThemes.colors.primary,
              },
            }}
          >
            {isCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </IconButton>
        </Tooltip>

        <List sx={{ flexGrow: 1 }}>
          {navigationItems.map((item) => {
            const Icon = item.icon;

            if (item.type === "link") {
              return (
                <Tooltip
                  key={item.href}
                  title={isCollapsed ? item.label : ""}
                  placement="right"
                >
                  <ListItemButton
                    component={Link}
                    href={item.href}
                    selected={pathname === item.href}
                    sx={[
                      {
                        borderRadius: systemThemes.radius.sm,
                        color: systemThemes.colors.text.inverse,
                        mb: 0.5,
                        mx: 1,
                        "&.Mui-selected": {
                          bgcolor: systemThemes.colors.primary,
                        },
                        "&.Mui-selected:hover": {
                          bgcolor: systemThemes.colors.primary,
                        },
                        "&:hover": {
                          bgcolor: systemThemes.colors.sidebarHover,
                        },
                      },
                      isCollapsed && {
                        justifyContent: "center",
                        px: 1,
                      },
                    ]}
                  >
                    <ListItemIcon
                      sx={{
                        color: systemThemes.colors.text.inverse,
                        fontSize: 13,
                        fontWeight: 700,
                        justifyContent: "center",
                        minWidth: 32,
                      }}
                    >
                      <Icon fontSize="small" />
                    </ListItemIcon>
                    {!isCollapsed && <ListItemText primary={item.label} />}
                  </ListItemButton>
                </Tooltip>
              );
            }

            const isGroupOpen = openMenuIds.includes(item.id);
            const isGroupSelected = isCollapsed
              ? pathname.startsWith(item.activePath)
              : pathname === item.href;

            return (
              <Box key={item.id}>
                <Tooltip
                  title={isCollapsed ? item.label : ""}
                  placement="right"
                >
                  <ListItemButton
                    selected={isGroupSelected}
                    onClick={() => {
                      if (!isCollapsed) {
                        toggleMenuGroup(item.id);
                      }
                    }}
                    aria-expanded={!isCollapsed && isGroupOpen}
                    sx={[
                      {
                        borderRadius: systemThemes.radius.sm,
                        color: systemThemes.colors.text.inverse,
                        mb: 0.5,
                        mx: 1,
                        "&.Mui-selected": {
                          bgcolor: systemThemes.colors.primary,
                        },
                        "&.Mui-selected:hover": {
                          bgcolor: systemThemes.colors.primary,
                        },
                        "&:hover": {
                          bgcolor: systemThemes.colors.sidebarHover,
                        },
                      },
                      isCollapsed && {
                        justifyContent: "center",
                        px: 1,
                      },
                    ]}
                  >
                    <ListItemIcon
                      sx={{
                        color: systemThemes.colors.text.inverse,
                        fontSize: 13,
                        fontWeight: 700,
                        justifyContent: "center",
                        minWidth: 32,
                      }}
                    >
                      <Icon fontSize="small" />
                    </ListItemIcon>
                    {!isCollapsed && (
                      <>
                        <ListItemText primary={item.label} />
                        {isGroupOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                      </>
                    )}
                  </ListItemButton>
                </Tooltip>

                <Collapse
                  in={!isCollapsed && isGroupOpen}
                  timeout="auto"
                  unmountOnExit
                >
                  <List component="div" disablePadding>
                    {item.children.map((child) => {
                      const ChildIcon = child.icon;

                      return (
                        <ListItemButton
                          key={child.href}
                          component={Link}
                          href={child.href}
                          selected={pathname === child.href}
                          sx={{
                            borderRadius: systemThemes.radius.sm,
                            color: systemThemes.colors.text.inverse,
                            mb: 0.5,
                            mx: 1,
                            pl: 4,
                            "&.Mui-selected": {
                              bgcolor: systemThemes.colors.primary,
                            },
                            "&.Mui-selected:hover": {
                              bgcolor: systemThemes.colors.primary,
                            },
                            "&:hover": {
                              bgcolor: systemThemes.colors.sidebarHover,
                            },
                          }}
                        >
                          <ListItemIcon
                            sx={{
                              color: systemThemes.colors.text.inverse,
                              fontSize: 13,
                              fontWeight: 700,
                              justifyContent: "center",
                              minWidth: 32,
                            }}
                          >
                            <ChildIcon fontSize="small" />
                          </ListItemIcon>
                          <ListItemText primary={child.label} />
                        </ListItemButton>
                      );
                    })}
                  </List>
                </Collapse>
              </Box>
            );
          })}
        </List>

        <Box
          component="button"
          onClick={(event) => setUserMenuAnchor(event.currentTarget)}
          sx={[
            {
              alignItems: "center",
              background: "transparent",
              border: 0,
              borderRadius: systemThemes.radius.sm,
              color: systemThemes.colors.text.inverse,
              cursor: "pointer",
              display: "flex",
              gap: 1.25,
              m: 1,
              p: 1.25,
              textAlign: "left",
              width: "auto",
              "&:hover": {
                bgcolor: systemThemes.colors.sidebarHover,
              },
            },
            isCollapsed && {
              justifyContent: "center",
              p: 1,
            },
          ]}
          type="button"
        >
          <Avatar
            sx={{
              bgcolor: systemThemes.colors.primary,
              color: systemThemes.colors.text.inverse,
              height: 36,
              width: 36,
            }}
          >
            {loggedInUser.initials}
          </Avatar>
          <Box sx={{ display: isCollapsed ? "none" : "block", minWidth: 0 }}>
            <Typography noWrap sx={{ fontSize: 14, fontWeight: 600 }}>
              {loggedInUser.name}
            </Typography>
            <Typography noWrap sx={{ color: "rgba(255,255,255,0.72)", fontSize: 12 }}>
              {loggedInUser.role}
            </Typography>
          </Box>
        </Box>

        <Menu
          anchorEl={userMenuAnchor}
          open={isUserMenuOpen}
          onClose={() => setUserMenuAnchor(null)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
          transformOrigin={{ vertical: "bottom", horizontal: "center" }}
          slotProps={{
            paper: {
              sx: {
                minWidth: 180,
              },
            },
          }}
        >
          <MenuItem
            component={Link}
            href="/profile"
            onClick={() => setUserMenuAnchor(null)}
          >
            ดูโปรไฟล์
          </MenuItem>
          <MenuItem
            component={Link}
            href="/login"
            onClick={() => setUserMenuAnchor(null)}
            sx={{
              color: "error.main",
              "&:hover": {
                bgcolor: "error.light",
                color: "error.contrastText",
              },
            }}
          >
            ออกจากระบบ
          </MenuItem>
        </Menu>
      </Drawer>

      <Box
        component="main"
        sx={{
          bgcolor: systemThemes.colors.background,
          color: "text.primary",
          flexGrow: 1,
          height: "100vh",
          overflow: "auto",
          p: systemThemes.layout.mainPadding,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
