// import React, { useEffect, useState } from "react";
// import {
//   Grid,
//   Card,
//   CardContent,
//   Typography,
//   Box,
//   Backdrop,
//   CircularProgress,
//   Stack,
//   Divider,
//   useTheme,
//   Paper,
// } from "@mui/material";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip as RechartsTooltip,
//   ResponsiveContainer,
//   Cell,
// } from "recharts";

// // استيراد الأيقونات
// import BusinessIcon from "@mui/icons-material/Business";
// import PeopleIcon from "@mui/icons-material/People";
// import ReportProblemIcon from "@mui/icons-material/ReportProblem";

// // استيراد الخدمات
// import { getAllComplaints } from "../api/services/complaintService";
// import { getAllAgencies } from "../api/services/agencyService";
// import { getAllUsers } from "../api/services/employeeService";

// const DashboardHome = () => {
//   const theme = useTheme();
//   const [loading, setLoading] = useState(true);
//   const [data, setData] = useState({
//     totalComplaints: 0,
//     totalAgencies: 0,
//     totalEmployees: 0,
//     complaintsPerAgency: [],
//     employeesPerAgency: [],
//   });

//   const fetchDashboardData = async () => {
//     setLoading(true);
//     try {
//       const [complaintsRes, agenciesRes, usersRes] = await Promise.all([
//         getAllComplaints(),
//         getAllAgencies(),
//         getAllUsers(),
//       ]);

//       // --- حل مشكلة agencies.map is not a function ---
//       // نتحقق من أننا استلمنا مصفوفة، وإلا نبحث عنها في .data أو نضع مصفوفة فارغة
//       const complaints = Array.isArray(complaintsRes.data)
//         ? complaintsRes.data
//         : complaintsRes.data?.data || [];
//       const agencies = Array.isArray(agenciesRes.data)
//         ? agenciesRes.data
//         : agenciesRes.data?.data || [];
//       const users = Array.isArray(usersRes.data)
//         ? usersRes.data
//         : usersRes.data?.data || [];

//       // 1. حساب الإحصائيات العامة
//       const totalComplaints = complaints.length;
//       const totalAgencies = agencies.length;
//       const totalEmployees = users.filter((u) => u.role === "employee").length;

//       // 2. معالجة بيانات المخطط البياني (الشكاوى لكل هيئة)
//       // الآن map ستعمل لأننا ضمنّا أن agencies مصفوفة
//       const chartData = agencies
//         .map((agency) => {
//           const count = complaints.filter(
//             (c) => Number(c.agency_id) === Number(agency.id)
//           ).length;
//           return {
//             name: agency.name,
//             value: count,
//           };
//         })
//         .sort((a, b) => b.value - a.value);

//       // 3. معالجة بيانات الموظفين لكل هيئة
//       const empPerAgency = agencies.map((agency) => {
//         return {
//           name: agency.name,
//           count: users.filter(
//             (u) =>
//               Number(u.agency_id) === Number(agency.id) && u.role === "employee"
//           ).length,
//         };
//       });

//       setData({
//         totalComplaints,
//         totalAgencies,
//         totalEmployees,
//         complaintsPerAgency: chartData,
//         employeesPerAgency: empPerAgency,
//       });
//     } catch (error) {
//       console.error("Error fetching dashboard data", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const COLORS = [
//     "#1976d2",
//     "#9c27b0",
//     "#ed6c02",
//     "#d32f2f",
//     "#2e7d32",
//     "#0288d1",
//   ];

//   const StatCard = ({ title, value, icon, color }) => (
//     <Card
//       sx={{
//         height: "100%",
//         boxShadow: 3,
//         borderRadius: 3,
//         bgcolor: color,
//         color: "white",
//       }}
//     >
//       <CardContent>
//         <Stack
//           direction="row"
//           justifyContent="space-between"
//           alignItems="center"
//         >
//           <Box>
//             <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>
//               {title}
//             </Typography>
//             <Typography variant="h3" fontWeight="bold">
//               {value}
//             </Typography>
//           </Box>
//           <Box
//             sx={{
//               bgcolor: "rgba(255,255,255,0.2)",
//               p: 1,
//               borderRadius: 2,
//               display: "flex",
//             }}
//           >
//             {icon}
//           </Box>
//         </Stack>
//       </CardContent>
//     </Card>
//   );

//   return (
//     <Box sx={{ p: 2 }}>
//       {/* شاشة التحميل */}
//       <Backdrop
//         sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
//         open={loading}
//       >
//         <Stack alignItems="center" spacing={2}>
//           <CircularProgress color="inherit" />
//           <Typography>جاري تحليل بيانات النظام...</Typography>
//         </Stack>
//       </Backdrop>

//       <Typography
//         variant="h4"
//         sx={{ mb: 4, fontWeight: "bold", color: "primary.main" }}
//       >
//         لوحة التحكم الرئيسية
//       </Typography>

//       {/* الكروت العلوية */}
//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         <Grid item xs={12} sm={6} md={4}>
//           <StatCard
//             title="إجمالي الشكاوى"
//             value={data.totalComplaints}
//             icon={<ReportProblemIcon fontSize="large" />}
//             color="error.dark"
//           />
//         </Grid>
//         <Grid item xs={12} sm={6} md={4}>
//           <StatCard
//             title="الهيئات المسجلة"
//             value={data.totalAgencies}
//             icon={<BusinessIcon fontSize="large" />}
//             color="primary.dark"
//           />
//         </Grid>
//         <Grid item xs={12} sm={6} md={4}>
//           <StatCard
//             title="إجمالي الموظفين"
//             value={data.totalEmployees}
//             icon={<PeopleIcon fontSize="large" />}
//             color="success.dark"
//           />
//         </Grid>
//       </Grid>

//       <Grid container spacing={3}>
//         {/* المخطط البياني */}
//         <Grid item xs={12} lg={8}>
//           <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 2, height: 450 }}>
//             <Typography variant="h6" fontWeight="bold" gutterBottom>
//               توزيع الشكاوى حسب الهيئة
//             </Typography>
//             <ResponsiveContainer width="100%" height="90%">
//               <BarChart data={data.complaintsPerAgency}>
//                 <CartesianGrid strokeDasharray="3 3" vertical={false} />
//                 <XAxis dataKey="name" tick={{ fontSize: 12 }} />
//                 <YAxis />
//                 <RechartsTooltip cursor={{ fill: "rgba(0,0,0,0.05)" }} />
//                 <Bar dataKey="value" name="عدد الشكاوى">
//                   {data.complaintsPerAgency.map((entry, index) => (
//                     <Cell
//                       key={`cell-${index}`}
//                       fill={COLORS[index % COLORS.length]}
//                     />
//                   ))}
//                 </Bar>
//               </BarChart>
//             </ResponsiveContainer>
//           </Paper>
//         </Grid>

//         {/* توزيع الموظفين */}
//         <Grid item xs={12} lg={4}>
//           <Paper
//             sx={{
//               p: 3,
//               borderRadius: 3,
//               boxShadow: 2,
//               height: 450,
//               overflowY: "auto",
//             }}
//           >
//             <Typography variant="h6" fontWeight="bold" gutterBottom>
//               القوى العاملة لكل جهة
//             </Typography>
//             <Divider sx={{ my: 2 }} />
//             <Stack spacing={3}>
//               {data.employeesPerAgency.map((agency, index) => (
//                 <Box key={index}>
//                   <Box
//                     sx={{
//                       display: "flex",
//                       justifyContent: "space-between",
//                       mb: 1,
//                     }}
//                   >
//                     <Typography variant="body2" fontWeight="600">
//                       {agency.name}
//                     </Typography>
//                     <Typography variant="caption" color="primary.main">
//                       {agency.count} موظف
//                     </Typography>
//                   </Box>
//                   <Box
//                     sx={{
//                       width: "100%",
//                       height: 10,
//                       bgcolor: "#f0f0f0",
//                       borderRadius: 5,
//                       overflow: "hidden",
//                     }}
//                   >
//                     <Box
//                       sx={{
//                         width: `${
//                           (agency.count / (data.totalEmployees || 1)) * 100
//                         }%`,
//                         height: "100%",
//                         bgcolor: COLORS[index % COLORS.length],
//                         transition: "width 1s ease-in-out",
//                       }}
//                     />
//                   </Box>
//                 </Box>
//               ))}
//             </Stack>
//           </Paper>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// };

// export default DashboardHome;
import React from "react";
// 1. استيراد useQuery من المكتبة الجديدة
import { useQuery } from "@tanstack/react-query";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Backdrop,
  CircularProgress,
  Stack,
  Divider,
  Paper,
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

import BusinessIcon from "@mui/icons-material/Business";
import PeopleIcon from "@mui/icons-material/People";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";

import { getAllComplaints } from "../api/services/complaintService";
import { getAllAgencies } from "../api/services/agencyService";
import { getAllUsers } from "../api/services/employeeService";

const DashboardHome = () => {
  // 2. استخدام useQuery لجلب ومعالجة البيانات
  const { data, isLoading } = useQuery({
    queryKey: ["dashboard-stats"], // مفتاح الكاش
    queryFn: async () => {
      // تنفيذ جميع الطلبات بالتوازي
      const [complaintsRes, agenciesRes, usersRes] = await Promise.all([
        getAllComplaints(),
        getAllAgencies(),
        getAllUsers(),
      ]);

      // معالجة المصفوفات لضمان عدم حدوث خطأ map
      const complaints = complaintsRes.data?.data || complaintsRes.data || [];
      const agencies = agenciesRes.data?.data || agenciesRes.data || [];
      const users = usersRes.data?.data || usersRes.data || [];

      // حساب الإحصائيات
      const totalComplaints = complaints.length;
      const totalAgencies = agencies.length;
      const totalEmployees = users.filter((u) => u.role === "employee").length;

      // معالجة بيانات المخططات
      const complaintsPerAgency = agencies
        .map((agency) => ({
          name: agency.name,
          value: complaints.filter(
            (c) => Number(c.agency_id) === Number(agency.id)
          ).length,
        }))
        .sort((a, b) => b.value - a.value);

      const employeesPerAgency = agencies.map((agency) => ({
        name: agency.name,
        count: users.filter(
          (u) =>
            Number(u.agency_id) === Number(agency.id) && u.role === "employee"
        ).length,
      }));

      return {
        totalComplaints,
        totalAgencies,
        totalEmployees,
        complaintsPerAgency,
        employeesPerAgency,
      };
    },
    // إعدادات إضافية لجعل اللوحة سريعة جداً
    staleTime: 1000 * 60 * 2, // البيانات تبقى "طازجة" لدقيقتين
  });

  const COLORS = [
    "#1976d2",
    "#9c27b0",
    "#ed6c02",
    "#d32f2f",
    "#2e7d32",
    "#0288d1",
  ];

  // مكون فرعي للكروت
  const StatCard = ({ title, value, icon, color }) => (
    <Card
      sx={{
        height: "100%",
        boxShadow: 3,
        borderRadius: 3,
        bgcolor: color,
        color: "white",
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>
              {title}
            </Typography>
            <Typography variant="h3" fontWeight="bold">
              {value}
            </Typography>
          </Box>
          <Box
            sx={{
              bgcolor: "rgba(255,255,255,0.2)",
              p: 1,
              borderRadius: 2,
              display: "flex",
            }}
          >
            {icon}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );

  // شاشة التحميل تظهر فقط في أول مرة (عندما لا يوجد كاش)
  if (isLoading) {
    return (
      <Backdrop sx={{ color: "#fff", zIndex: 1000 }} open={true}>
        <Stack alignItems="center" spacing={2}>
          <CircularProgress color="inherit" />
          <Typography>جاري تحليل بيانات النظام...</Typography>
        </Stack>
      </Backdrop>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography
        variant="h4"
        sx={{ mb: 4, fontWeight: "bold", color: "primary.main" }}
      >
        لوحة التحكم الرئيسية
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="إجمالي الشكاوى"
            value={data?.totalComplaints}
            icon={<ReportProblemIcon fontSize="large" />}
            color="error.dark"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="الهيئات المسجلة"
            value={data?.totalAgencies}
            icon={<BusinessIcon fontSize="large" />}
            color="primary.dark"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="إجمالي الموظفين"
            value={data?.totalEmployees}
            icon={<PeopleIcon fontSize="large" />}
            color="success.dark"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* المخطط البياني */}
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 2, height: 450 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              توزيع الشكاوى حسب الهيئة
            </Typography>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={data?.complaintsPerAgency}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <RechartsTooltip cursor={{ fill: "rgba(0,0,0,0.05)" }} />
                <Bar dataKey="value" name="عدد الشكاوى">
                  {data?.complaintsPerAgency.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* قائمة القوى العاملة */}
        <Grid item xs={12} lg={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: 2,
              height: 450,
              overflowY: "auto",
            }}
          >
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              القوى العاملة لكل جهة
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Stack spacing={3}>
              {data?.employeesPerAgency.map((agency, index) => (
                <Box key={index}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 1,
                    }}
                  >
                    <Typography variant="body2" fontWeight="600">
                      {agency.name}
                    </Typography>
                    <Typography variant="caption" color="primary.main">
                      {agency.count} موظف
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      width: "100%",
                      height: 10,
                      bgcolor: "#f0f0f0",
                      borderRadius: 5,
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      sx={{
                        width: `${
                          (agency.count / (data.totalEmployees || 1)) * 100
                        }%`,
                        height: "100%",
                        bgcolor: COLORS[index % COLORS.length],
                        transition: "width 1s ease-in-out",
                      }}
                    />
                  </Box>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardHome;
