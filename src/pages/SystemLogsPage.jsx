// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Typography,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
// } from "@mui/material";
// import { getSystemLogs } from "../api/services/systemLogService";

// const SystemLogsPage = () => {
//   const [logs, setLogs] = useState([]);

//   useEffect(() => {
//     getSystemLogs().then((res) => setLogs(res.data));
//   }, []);

//   return (
//     <Box>
//       <Typography variant="h4" sx={{ mb: 3 }}>
//         سجلات النظام (Audit Logs)
//       </Typography>
//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead sx={{ bgcolor: "grey.100" }}>
//             <TableRow>
//               <TableCell>المستخدم</TableCell>
//               <TableCell>العملية</TableCell>
//               <TableCell>التاريخ</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {logs.map((log, index) => (
//               <TableRow key={index}>
//                 <TableCell>{log.user_name}</TableCell>
//                 <TableCell>{log.action}</TableCell>
//                 <TableCell>
//                   {new Date(log.created_at).toLocaleString()}
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </Box>
//   );
// };
// export default SystemLogsPage;
import React, { useEffect, useState } from "react";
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
  Card,
  CardContent,
  TextField,
  InputAdornment,
  Stack,
  Avatar,
} from "@mui/material";

// استيراد الأيقونات
import HistoryIcon from "@mui/icons-material/History";
import SearchIcon from "@mui/icons-material/Search";
import StorageIcon from "@mui/icons-material/Storage";
import PersonIcon from "@mui/icons-material/Person";

// استيراد الخدمة (تأكد من وجودها في ملف api)
import { getSystemLogs } from "../api/services/systemLogService";

const SystemLogsPage = () => {
  const [logs, setLogs] = useState([]); // مصفوفة فارغة كقيمة ابتدائية
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await getSystemLogs();

      // الحل الجوهري: التحقق من هيكلية البيانات القادمة من API
      const logsData = Array.isArray(res.data) ? res.data : res.data.data || []; // إذا كان pagination نأخذ res.data.data

      setLogs(logsData);
    } catch (error) {
      console.error("خطأ في جلب السجلات:", error);
      setLogs([]); // ضمان بقاء الحالة مصفوفة عند الخطأ
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  // فلترة السجلات بناءً على البحث
  const filteredLogs = logs.filter((log) => {
    const term = searchTerm.toLowerCase();
    return (
      log.action?.toLowerCase().includes(term) ||
      log.description?.toLowerCase().includes(term) ||
      String(log.user_id).includes(term)
    );
  });

  // تحديد لون الـ Chip بناءً على نوع العملية
  const getActionColor = (action) => {
    const a = action.toLowerCase();
    if (a.includes("create") || a.includes("add")) return "success";
    if (a.includes("delete")) return "error";
    if (a.includes("update") || a.includes("edit")) return "info";
    return "secondary";
  };

  return (
    <Box sx={{ p: 2 }}>
      {/* العنوان */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 3, gap: 1 }}>
        <HistoryIcon fontSize="large" color="primary" />
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", color: "primary.main" }}
        >
          سجلات النظام (Audit Logs)
        </Typography>
      </Box>

      {/* شريط البحث */}
      <Card sx={{ mb: 3, borderRadius: 2, boxShadow: 1 }}>
        <CardContent>
          <TextField
            fullWidth
            placeholder="بحث في العمليات (إضافة، حذف، ID المستخدم)..."
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
          />
        </CardContent>
      </Card>

      {/* جدول السجلات */}
      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: "primary.main" }}>
            <TableRow>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                المستخدم
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                العملية
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                الوصف
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                عنوان IP
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                التاريخ والوقت
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  جاري تحميل السجلات...
                </TableCell>
              </TableRow>
            ) : filteredLogs.length > 0 ? (
              filteredLogs.map((log) => (
                <TableRow key={log.id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Avatar sx={{ width: 24, height: 24, fontSize: 12 }}>
                        <PersonIcon sx={{ fontSize: 16 }} />
                      </Avatar>
                      <Typography variant="body2">ID: {log.user_id}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={log.action}
                      color={getActionColor(log.action)}
                      size="small"
                      sx={{ fontWeight: "bold" }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: "text.secondary" }}>
                    {log.description}
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <StorageIcon
                        sx={{ fontSize: 14, color: "action.disabled" }}
                      />
                      <Typography variant="caption">
                        {log.ip_address || "0.0.0.0"}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {new Date(log.created_at).toLocaleString("ar-EG")}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                  لا توجد سجلات مطابقة للبحث
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default SystemLogsPage;
