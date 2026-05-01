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
import { layoutStyles, sidebarStyles } from "./designSystem";

const saleMenuItems = [
  {
    icon: RequestQuoteOutlinedIcon,
    label: "ใบสั่งซื้อ",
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
    return <Box sx={layoutStyles.blankPage}>{children}</Box>;
  }

  return (
    <Box sx={layoutStyles.appShell}>
      <Drawer
        variant="permanent"
        sx={isCollapsed ? sidebarStyles.drawerCollapsed : sidebarStyles.drawer}
      >
        <Toolbar
          sx={[
            sidebarStyles.toolbar,
            isCollapsed && sidebarStyles.toolbarCollapsed,
          ]}
        >
          <Box sx={sidebarStyles.brand}>
            <Box
              component="img"
              src="/image/icon.jpg"
              alt="YANTHONG logo"
              sx={sidebarStyles.brandLogo}
            />
            <Typography
              variant="body1"
              noWrap
              sx={isCollapsed ? sidebarStyles.brandNameCollapsed : undefined}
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
            sx={sidebarStyles.toggleButton}
          >
            {isCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </IconButton>
        </Tooltip>

        <List sx={sidebarStyles.navList}>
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
                      sidebarStyles.navItem,
                      isCollapsed && sidebarStyles.navItemCollapsed,
                    ]}
                  >
                    <ListItemIcon sx={sidebarStyles.navIcon}>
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
                      sidebarStyles.navItem,
                      isCollapsed && sidebarStyles.navItemCollapsed,
                    ]}
                  >
                    <ListItemIcon sx={sidebarStyles.navIcon}>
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
                          sx={sidebarStyles.subNavItem}
                        >
                          <ListItemIcon sx={sidebarStyles.navIcon}>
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
            sidebarStyles.userButton,
            isCollapsed && sidebarStyles.userButtonCollapsed,
          ]}
          type="button"
        >
          <Avatar sx={sidebarStyles.userAvatar}>{loggedInUser.initials}</Avatar>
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
              sx: sidebarStyles.userMenuPaper,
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
        sx={layoutStyles.main}
      >
        {children}
      </Box>
    </Box>
  );
}
