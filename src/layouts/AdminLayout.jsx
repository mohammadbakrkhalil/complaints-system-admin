import React, { useState } from "react";
import {
  Box,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Divider,
  Container,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardIcon from "@mui/icons-material/Dashboard"; // Dashboard
import BusinessIcon from "@mui/icons-material/Business"; // Agencies
import PeopleIcon from "@mui/icons-material/People"; // Employees
import GroupIcon from "@mui/icons-material/Group"; // Users
import ReportProblemIcon from "@mui/icons-material/ReportProblem"; // Complaints
import HistoryIcon from "@mui/icons-material/History"; // Logs
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { logout } from "../api/services/authService";

const drawerWidth = 240;

const menuItems = [
  { text: "لوحة التحكم", icon: <DashboardIcon />, path: "/admin/dashboard" },
  { text: "إدارة الهيئات", icon: <BusinessIcon />, path: "/admin/agencies" }, // صفحتنا القادمة
  { text: "الموظفين", icon: <PeopleIcon />, path: "/admin/employees" },
  { text: "المستخدمين", icon: <GroupIcon />, path: "/admin/users" },
  { text: "الشكاوى", icon: <ReportProblemIcon />, path: "/admin/complaints" },
  { text: "سجلات النظام", icon: <HistoryIcon />, path: "/admin/logs" },
];

const AdminLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = async () => {
    try {
      await logout(); // استدعاء API الخروج
    } catch (e) {
      console.error(e);
    }
    localStorage.removeItem("admin_token"); // حذف التوكين
    navigate("/login");
  };

  // محتوى القائمة الجانبية
  const drawer = (
    <div>
      <Toolbar sx={{ backgroundColor: "primary.main", color: "white" }}>
        <Typography variant="h6" noWrap component="div">
          لوحة الأدمن
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              onClick={() => navigate(item.path)}
              selected={location.pathname === item.path}
            >
              <ListItemIcon
                sx={{
                  color:
                    location.pathname === item.path
                      ? "primary.main"
                      : "inherit",
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* Header (AppBar) */}
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            نظام الشكاوى الحكومي
          </Typography>
          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
          >
            خروج
          </Button>
        </Toolbar>
      </AppBar>

      {/* Sidebar (Drawer) */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        {/* للموبايل */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
        {/* للشاشات الكبيرة */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* المحتوى الرئيسي للصفحة */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        <Toolbar /> {/* مسافة فارغة تحت الـ Header */}
        <Container maxWidth="lg">
          {/* هنا سيتم عرض الصفحات الداخلية مثل الهيئات والموظفين */}
          <Outlet />
        </Container>
        {/* Footer بسيط */}
        <Box
          sx={{
            mt: 4,
            pt: 2,
            borderTop: "1px solid #e0e0e0",
            textAlign: "center",
            color: "text.secondary",
          }}
        >
          <Typography variant="body2">جميع الحقوق محفوظة © 2024</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default AdminLayout;
