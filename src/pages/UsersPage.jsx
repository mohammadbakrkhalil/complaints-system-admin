// import React, { useState } from "react";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { useSnackbar } from "notistack";
// import {
//   Box,
//   Button,
//   Typography,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   IconButton,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   TextField,
//   DialogActions,
//   Grid,
//   InputAdornment,
//   Tooltip,
//   Stack,
//   Card,
//   CardContent,
//   Avatar,
//   CircularProgress,
//   LinearProgress,
//   DialogContentText,
// } from "@mui/material";

// import AddIcon from "@mui/icons-material/Add";
// import DeleteIcon from "@mui/icons-material/Delete";
// import EditIcon from "@mui/icons-material/Edit";
// import SearchIcon from "@mui/icons-material/Search";
// import GroupIcon from "@mui/icons-material/Group";
// import PersonIcon from "@mui/icons-material/Person";
// import WarningAmberIcon from "@mui/icons-material/WarningAmber";

// import { getAllUsers, deleteUser } from "../api/services/employeeService";

// const UsersPage = () => {
//   const queryClient = useQueryClient();
//   const { enqueueSnackbar } = useSnackbar();

//   const [searchTerm, setSearchTerm] = useState("");
//   const [open, setOpen] = useState(false);
//   const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
//   const [userToDelete, setUserToDelete] = useState(null);
//   const [editMode, setEditMode] = useState(false);
//   const [currentId, setCurrentId] = useState(null);

//   const [userData, setUserData] = useState({
//     firstName: "",
//     lastName: "",
//     cardId: "",
//     email: "",
//     password: "",
//   });

//   // 1. جلب المواطنين
//   const { data: users = [], isLoading } = useQuery({
//     queryKey: ["citizens"],
//     queryFn: async () => {
//       const response = await getAllUsers();
//       const data = response.data?.data || response.data || [];
//       return data.filter(
//         (user) => user.role === "citizen" || user.role === "user"
//       );
//     },
//   });

//   // 2. ميوتايشن الحذف مع الإشعارات
//   const deleteMutation = useMutation({
//     mutationFn: deleteUser,
//     onSuccess: () => {
//       enqueueSnackbar("تم حذف بيانات المواطن بنجاح", { variant: "success" });
//       queryClient.invalidateQueries(["citizens"]);
//       setDeleteDialogOpen(false);
//       setUserToDelete(null);
//     },
//     onError: () => {
//       enqueueSnackbar("حدث خطأ أثناء محاولة الحذف", { variant: "error" });
//     },
//   });

//   // المنطق المساعد
//   const filteredUsers = users.filter((user) => {
//     const term = searchTerm.toLowerCase();
//     return (
//       user.firstName?.toLowerCase().includes(term) ||
//       user.lastName?.toLowerCase().includes(term) ||
//       String(user.cardId).includes(term) ||
//       String(user.email).toLowerCase().includes(term)
//     );
//   });

//   const handleChange = (e) => {
//     setUserData({ ...userData, [e.target.name]: e.target.value });
//   };

//   const handleOpenAdd = () => {
//     setEditMode(false);
//     setUserData({
//       firstName: "",
//       lastName: "",
//       cardId: "",
//       email: "",
//       password: "",
//     });
//     setOpen(true);
//   };

//   const handleOpenEdit = (user) => {
//     setEditMode(true);
//     setCurrentId(user.id);
//     setUserData({ ...user, password: "" });
//     setOpen(true);
//   };

//   const handleConfirmDelete = (user) => {
//     setUserToDelete(user);
//     setDeleteDialogOpen(true);
//   };

//   const handleSave = () => {
//     if (editMode) {
//       enqueueSnackbar("تعديل البيانات سيتم ربطه بالـ API قريباً", {
//         variant: "info",
//       });
//       setOpen(false);
//     } else {
//       enqueueSnackbar("جاري إضافة المواطن...", { variant: "info" });
//       setOpen(false);
//     }
//   };

//   return (
//     <Box sx={{ p: 2 }}>
//       {/* هيدر الصفحة */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           mb: 3,
//         }}
//       >
//         <Typography
//           variant="h4"
//           sx={{
//             fontWeight: "bold",
//             color: "primary.main",
//             display: "flex",
//             alignItems: "center",
//             gap: 1,
//           }}
//         >
//           <GroupIcon fontSize="large" /> إدارة المواطنين
//         </Typography>
//         <Button
//           variant="contained"
//           size="large"
//           startIcon={<AddIcon />}
//           onClick={handleOpenAdd}
//           sx={{ borderRadius: 2 }}
//         >
//           إضافة مستخدم
//         </Button>
//       </Box>

//       {/* شريط البحث */}
//       <Card sx={{ mb: 3, borderRadius: 2, boxShadow: 1 }}>
//         <CardContent sx={{ py: 2 }}>
//           <TextField
//             fullWidth
//             placeholder="بحث عن مواطن (الاسم، البريد، الهوية)..."
//             size="small"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <SearchIcon color="action" />
//                 </InputAdornment>
//               ),
//             }}
//           />
//         </CardContent>
//       </Card>

//       {/* الجدول مع تحميل موضعي علوي */}
//       <TableContainer
//         component={Paper}
//         elevation={3}
//         sx={{ borderRadius: 2, position: "relative", overflow: "hidden" }}
//       >
//         {(isLoading || deleteMutation.isPending) && (
//           <LinearProgress
//             sx={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 }}
//           />
//         )}

//         <Table>
//           <TableHead sx={{ bgcolor: "primary.dark" }}>
//             <TableRow>
//               <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                 #
//               </TableCell>
//               <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                 الاسم الكامل
//               </TableCell>
//               <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                 البريد الإلكتروني
//               </TableCell>
//               <TableCell sx={{ color: "white", fontWeight: "bold" }}>
//                 رقم الهوية
//               </TableCell>
//               <TableCell
//                 sx={{ color: "white", fontWeight: "bold" }}
//                 align="center"
//               >
//                 الإجراءات
//               </TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {filteredUsers.length > 0 ? (
//               filteredUsers.map((user) => (
//                 <TableRow key={user.id} hover>
//                   <TableCell>
//                     <Avatar
//                       sx={{
//                         width: 32,
//                         height: 32,
//                         bgcolor: "secondary.main",
//                         fontSize: 14,
//                       }}
//                     >
//                       {user.firstName ? user.firstName[0] : "U"}
//                     </Avatar>
//                   </TableCell>
//                   <TableCell sx={{ fontWeight: 500 }}>
//                     <Stack direction="row" alignItems="center" gap={1}>
//                       <PersonIcon fontSize="small" color="action" />
//                       {user.firstName} {user.lastName}
//                     </Stack>
//                   </TableCell>
//                   <TableCell>{user.email}</TableCell>
//                   <TableCell>{user.cardId}</TableCell>
//                   <TableCell align="center">
//                     <Stack direction="row" spacing={1} justifyContent="center">
//                       <Tooltip title="تعديل">
//                         <IconButton
//                           color="primary"
//                           onClick={() => handleOpenEdit(user)}
//                         >
//                           <EditIcon fontSize="small" />
//                         </IconButton>
//                       </Tooltip>
//                       <Tooltip title="حذف">
//                         <IconButton
//                           color="error"
//                           onClick={() => handleConfirmDelete(user)}
//                         >
//                           <DeleteIcon fontSize="small" />
//                         </IconButton>
//                       </Tooltip>
//                     </Stack>
//                   </TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={5} align="center" sx={{ py: 5 }}>
//                   {!isLoading && (
//                     <Typography color="text.secondary">
//                       لا توجد نتائج مطابقة للبحث
//                     </Typography>
//                   )}
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* نافذة الإضافة / التعديل */}
//       <Dialog
//         open={open}
//         onClose={() => setOpen(false)}
//         maxWidth="sm"
//         fullWidth
//       >
//         <DialogTitle
//           sx={{
//             bgcolor: editMode ? "warning.dark" : "primary.main",
//             color: "white",
//           }}
//         >
//           {editMode ? "تعديل بيانات المواطن" : "إضافة مواطن جديد"}
//         </DialogTitle>
//         <DialogContent sx={{ mt: 2 }}>
//           <Grid container spacing={2} sx={{ mt: 1 }}>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 label="الاسم الأول"
//                 name="firstName"
//                 value={userData.firstName}
//                 onChange={handleChange}
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 fullWidth
//                 label="الاسم الأخير"
//                 name="lastName"
//                 value={userData.lastName}
//                 onChange={handleChange}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="رقم الهوية"
//                 name="cardId"
//                 value={userData.cardId}
//                 onChange={handleChange}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="البريد الإلكتروني"
//                 name="email"
//                 value={userData.email}
//                 onChange={handleChange}
//               />
//             </Grid>
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 type="password"
//                 label="كلمة المرور"
//                 name="password"
//                 value={userData.password}
//                 onChange={handleChange}
//               />
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ p: 3, bgcolor: "grey.50" }}>
//           <Button onClick={() => setOpen(false)} color="inherit">
//             إلغاء
//           </Button>
//           <Button
//             variant="contained"
//             onClick={handleSave}
//             color={editMode ? "warning" : "primary"}
//           >
//             {editMode ? "حفظ التعديلات" : "إضافة مواطن"}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* نافذة تأكيد الحذف الاحترافية */}
//       <Dialog
//         open={deleteDialogOpen}
//         onClose={() => !deleteMutation.isPending && setDeleteDialogOpen(false)}
//         PaperProps={{ sx: { borderRadius: 2 } }}
//       >
//         <DialogTitle
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             gap: 1.5,
//             color: "error.main",
//           }}
//         >
//           <WarningAmberIcon color="error" /> تأكيد الحذف النهائي
//         </DialogTitle>
//         <DialogContent>
//           <DialogContentText>
//             هل أنت متأكد من حذف حساب المواطن{" "}
//             <strong>
//               "{userToDelete?.firstName} {userToDelete?.lastName}"
//             </strong>
//             ؟
//             <br />
//             سيتم مسح كافة البيانات المرتبطة بهذا الرقم الوطني من النظام بشكل
//             دائم.
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions sx={{ p: 2, px: 3 }}>
//           <Button
//             onClick={() => setDeleteDialogOpen(false)}
//             disabled={deleteMutation.isPending}
//           >
//             تراجع
//           </Button>
//           <Button
//             onClick={() => deleteMutation.mutate(userToDelete?.id)}
//             variant="contained"
//             color="error"
//             disabled={deleteMutation.isPending}
//           >
//             {deleteMutation.isPending ? "جاري الحذف..." : "تأكيد الحذف"}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default UsersPage;
import React, { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSnackbar } from "notistack";
import {
  Box,
  Button,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Grid,
  InputAdornment,
  Tooltip,
  Stack,
  Card,
  CardContent,
  Avatar,
  LinearProgress,
  DialogContentText,
  TablePagination,
  useTheme,
  alpha,
} from "@mui/material";

import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Search as SearchIcon,
  Group as GroupIcon,
  WarningAmber as WarningIcon,
} from "@mui/icons-material";

import { getAllUsers, deleteUser } from "../api/services/employeeService";

const UsersPage = () => {
  const theme = useTheme();
  const queryClient = useQueryClient();
  const { enqueueSnackbar } = useSnackbar();

  // --- الحالات (States) ---
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  // 1. جلب البيانات (مرة واحدة فقط)
  const { data: allUsers = [], isLoading } = useQuery({
    queryKey: ["citizens"],
    queryFn: async () => {
      const response = await getAllUsers();
      const data = response.data?.data || response.data || [];
      return data.filter((u) => u.role === "citizen" || u.role === "user");
    },
  });

  // 2. منطق البحث المحلي (Client-side Search)
  // نستخدم useMemo لضمان عدم إعادة الحساب إلا عند تغير البحث أو البيانات
  const filteredUsers = useMemo(() => {
    return allUsers.filter((user) => {
      const term = searchTerm.toLowerCase();
      return (
        user.firstName?.toLowerCase().includes(term) ||
        user.lastName?.toLowerCase().includes(term) ||
        String(user.cardId).includes(term) ||
        user.email?.toLowerCase().includes(term)
      );
    });
  }, [allUsers, searchTerm]);

  // 3. تقسيم البيانات المعروضة (Pagination)
  const paginatedUsers = useMemo(() => {
    return filteredUsers.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    );
  }, [filteredUsers, page, rowsPerPage]);

  // --- المعالجات ---
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPage(0); // العودة للصفحة الأولى عند البحث
  };

  const handleChangePage = (event, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1400, margin: "auto" }}>
      {/* الهيدر */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <GroupIcon fontSize="large" /> إدارة المواطنين
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{ borderRadius: 2 }}
        >
          إضافة مواطن
        </Button>
      </Stack>

      {/* البحث المحلي - يعمل فوراً */}
      <Card
        sx={{
          mb: 3,
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        }}
      >
        <CardContent>
          <TextField
            fullWidth
            placeholder="بحث فوري (بالاسم أو الهوية أو البريد)..."
            value={searchTerm}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="primary" />
                </InputAdornment>
              ),
              sx: { borderRadius: 2 },
            }}
          />
        </CardContent>
      </Card>

      <TableContainer
        component={Paper}
        sx={{ borderRadius: 3, position: "relative" }}
      >
        {isLoading && (
          <LinearProgress
            sx={{ position: "absolute", top: 0, width: "100%" }}
          />
        )}

        <Table>
          <TableHead sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>المواطن</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>
                البريد الإلكتروني
              </TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>رقم الهوية</TableCell>
              <TableCell align="center" sx={{ fontWeight: "bold" }}>
                الإجراءات
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user) => (
                <TableRow key={user.id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ bgcolor: "primary.light", fontSize: 14 }}>
                        {user.firstName?.[0]}
                      </Avatar>
                      <Typography variant="subtitle2">
                        {user.firstName} {user.lastName}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.cardId}</TableCell>
                  <TableCell align="center">
                    <Stack direction="row" spacing={1} justifyContent="center">
                      <IconButton color="primary" size="small">
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => {
                          setUserToDelete(user);
                          setDeleteDialogOpen(true);
                        }}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 8 }}>
                  <Typography color="text.secondary">
                    لا توجد نتائج مطابقة
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <TablePagination
          component="div"
          count={filteredUsers.length} // هنا نستخدم طول النتائج المفلترة
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="الصفوف:"
        />
      </TableContainer>

      {/* نافذة الحذف كما هي */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle sx={{ color: "error.main" }}>
          <WarningIcon /> تأكيد الحذف
        </DialogTitle>
        <DialogContent>
          هل أنت متأكد من حذف <strong>{userToDelete?.firstName}</strong>؟
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>تراجع</Button>
          <Button variant="contained" color="error">
            حذف
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UsersPage;