import React, { useState } from "react";
// 1. استيراد هوكس React Query
import { useQuery } from "@tanstack/react-query";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Grid,
  Card,
  CardContent,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Avatar,
  Tooltip,
  CircularProgress,
  Backdrop,
} from "@mui/material";

import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import BusinessIcon from "@mui/icons-material/Business";

import { getAllComplaints } from "../api/services/complaintService";
import { getAllAgencies } from "../api/services/agencyService";
import { getAllUsers } from "../api/services/employeeService";

const ComplaintsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAgencyFilter, setSelectedAgencyFilter] = useState("all");

  // 2. جلب البيانات باستخدام React Query (متوازي تلقائياً)

  // جلب الشكاوى
  const { data: complaints = [], isLoading: loadingComplaints } = useQuery({
    queryKey: ["complaints"],
    queryFn: async () => {
      const res = await getAllComplaints();
      return res.data?.data || res.data || [];
    },
  });

  // جلب الهيئات (ستستخدم الكاش إذا زرت صفحة الهيئات سابقاً)
  const { data: agencies = [], isLoading: loadingAgencies } = useQuery({
    queryKey: ["agencies"],
    queryFn: async () => {
      const res = await getAllAgencies();
      return res.data?.data || res.data || [];
    },
  });

  // جلب المستخدمين للمطابقة
  const { data: users = [], isLoading: loadingUsers } = useQuery({
    queryKey: ["all-users"],
    queryFn: async () => {
      const res = await getAllUsers();
      return res.data?.data || res.data || [];
    },
  });

  const isLoading = loadingComplaints || loadingAgencies || loadingUsers;

  // --- دوال المساعدة (Helpers) ---

  const getUserName = (userId) => {
    const user = users.find((u) => u.id === userId);
    return user ? `${user.firstName} ${user.lastName}` : `مستخدم #${userId}`;
  };

  const getAgencyName = (agencyId) => {
    const agency = agencies.find((a) => a.id === agencyId);
    return agency ? agency.name : "غير محدد";
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "warning",
      resolved: "success",
      rejected: "error",
    };
    return colors[status] || "default";
  };

  // --- منطق الفلترة المتقدم ---
  const filteredComplaints = complaints.filter((item) => {
    const citizenName = getUserName(item.user_id).toLowerCase();
    const description = item.description?.toLowerCase() || "";
    const term = searchTerm.toLowerCase();

    const matchesSearch =
      description.includes(term) ||
      citizenName.includes(term) ||
      String(item.id).includes(term);
    const matchesAgency =
      selectedAgencyFilter === "all" ||
      String(item.agency_id) === String(selectedAgencyFilter);

    return matchesSearch && matchesAgency;
  });

  return (
    <Box sx={{ p: 2 }}>
      {/* لودر خلفي أثناء جلب أي من المصادر الثلاثة */}
      <Backdrop sx={{ color: "#fff", zIndex: 1500 }} open={isLoading}>
        <Stack alignItems="center" spacing={2}>
          <CircularProgress color="inherit" />
          <Typography>جاري مزامنة بيانات الشكاوى...</Typography>
        </Stack>
      </Backdrop>

      <Box sx={{ display: "flex", alignItems: "center", mb: 3, gap: 1 }}>
        <ReportProblemIcon fontSize="large" color="primary" />
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", color: "primary.main" }}
        >
          إدارة شكاوى النظام
        </Typography>
      </Box>

      {/* شريط البحث والفلترة */}
      <Card sx={{ mb: 3, borderRadius: 2 }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="بحث برقم الشكوى، الوصف، أو اسم المواطن..."
                size="small"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth size="small">
                <InputLabel>فلترة حسب الهيئة</InputLabel>
                <Select
                  value={selectedAgencyFilter}
                  label="فلترة حسب الهيئة"
                  onChange={(e) => setSelectedAgencyFilter(e.target.value)}
                >
                  <MenuItem value="all">عرض الكل</MenuItem>
                  {agencies.map((a) => (
                    <MenuItem key={a.id} value={a.id}>
                      {a.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ bgcolor: "primary.main" }}>
            <TableRow>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                رقم الشكوى
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                المواطن
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                الهيئة
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                التفاصيل والموقع
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                الحالة
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                التاريخ
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredComplaints.length > 0 ? (
              filteredComplaints.map((item) => (
                <TableRow key={item.id} hover>
                  <TableCell>#{item.id}</TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Avatar
                        sx={{
                          width: 28,
                          height: 28,
                          bgcolor: "secondary.light",
                        }}
                      >
                        <PersonIcon sx={{ fontSize: 18 }} />
                      </Avatar>
                      <Typography variant="body2">
                        {getUserName(item.user_id)}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <BusinessIcon
                        sx={{ fontSize: 18, color: "action.active" }}
                      />
                      <Typography variant="body2">
                        {getAgencyName(item.agency_id)}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ maxWidth: 250 }}>
                    <Tooltip title={item.description}>
                      <Typography
                        variant="body2"
                        noWrap
                        sx={{ fontWeight: 500 }}
                      >
                        {item.description}
                      </Typography>
                    </Tooltip>
                    <Stack
                      direction="row"
                      spacing={0.5}
                      alignItems="center"
                      sx={{ color: "text.secondary" }}
                    >
                      <LocationOnIcon sx={{ fontSize: 14 }} />
                      <Typography variant="caption">{item.location}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={item.status}
                      color={getStatusColor(item.status)}
                      size="small"
                      sx={{ fontWeight: "bold" }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption">
                      {new Date(item.created_at).toLocaleDateString("ar-EG")}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                  {isLoading
                    ? "جاري جلب البيانات..."
                    : "لا توجد شكاوى مطابقة للبحث"}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ComplaintsPage;
