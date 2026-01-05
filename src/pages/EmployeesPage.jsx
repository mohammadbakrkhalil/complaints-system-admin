import React, { useState } from "react";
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
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  InputAdornment,
  Chip,
  Tooltip,
  Stack,
  Card,
  CardContent,
  CircularProgress,
  LinearProgress,
  DialogContentText,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import BusinessIcon from "@mui/icons-material/Business";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

import {
  getAllUsers,
  addEmployee,
  deleteUser,
} from "../api/services/employeeService";
import { getAllAgencies } from "../api/services/agencyService";

const EmployeesPage = () => {
  const queryClient = useQueryClient();
  const { enqueueSnackbar } = useSnackbar();

  // حالات البحث والفلترة
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAgencyFilter, setSelectedAgencyFilter] = useState("all");

  // حالات النوافذ
  const [open, setOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [empToDelete, setEmpToDelete] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [newEmp, setNewEmp] = useState({
    firstName: "",
    lastName: "",
    cardId: "",
    email: "",
    password: "",
    agency_id: "",
  });

  // 1. جلب الموظفين
  const { data: employees = [], isLoading: loadingEmployees } = useQuery({
    queryKey: ["employees"],
    queryFn: async () => {
      const res = await getAllUsers();
      const data = res.data?.data || res.data || [];
      return data.filter((user) => user.role === "employee");
    },
  });

  // 2. جلب الهيئات
  const { data: agencies = [], isLoading: loadingAgencies } = useQuery({
    queryKey: ["agencies"],
    queryFn: async () => {
      const res = await getAllAgencies();
      return res.data?.data || res.data || [];
    },
  });

  // 3. ميوتايشن الإضافة
  const addMutation = useMutation({
    mutationFn: addEmployee,
    onSuccess: () => {
      enqueueSnackbar("تم تسجيل الموظف بنجاح", { variant: "success" });
      queryClient.invalidateQueries(["employees"]);
      setOpen(false);
    },
    onError: () =>
      enqueueSnackbar("حدث خطأ أثناء الإضافة", { variant: "error" }),
  });

  // 4. ميوتايشن الحذف
  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      enqueueSnackbar("تم حذف الموظف بنجاح", { variant: "success" });
      queryClient.invalidateQueries(["employees"]);
      setDeleteDialogOpen(false);
      setEmpToDelete(null);
    },
    onError: () =>
      enqueueSnackbar("فشل الحذف، حاول مرة أخرى", { variant: "error" }),
  });

  // --- المنطق المساعد ---
  const filteredEmployees = employees.filter((emp) => {
    const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase();
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      fullName.includes(term) || String(emp.cardId).includes(term);
    const matchesAgency =
      selectedAgencyFilter === "all" ||
      String(emp.agency_id) === String(selectedAgencyFilter);
    return matchesSearch && matchesAgency;
  });

  const getAgencyName = (agencyId) => {
    const agency = agencies.find((a) => a.id === Number(agencyId));
    return agency ? agency.name : "غير محدد";
  };

  const handleOpenAdd = () => {
    setEditMode(false);
    setNewEmp({
      firstName: "",
      lastName: "",
      cardId: "",
      email: "",
      password: "",
      agency_id: "",
    });
    setOpen(true);
  };

  const handleOpenEdit = (emp) => {
    setEditMode(true);
    setCurrentId(emp.id);
    setNewEmp({ ...emp, password: "" });
    setOpen(true);
  };

  const handleOpenDelete = (emp) => {
    setEmpToDelete(emp);
    setDeleteDialogOpen(true);
  };

  const handleSave = () => {
    if (editMode) {
      enqueueSnackbar("تعديل البيانات غير متاح حالياً عبر الـ API", {
        variant: "info",
      });
      setOpen(false);
    } else {
      addMutation.mutate(newEmp);
    }
  };

  const isAnyActionLoading = addMutation.isPending || deleteMutation.isPending;

  return (
    <Box sx={{ p: 2 }}>
      {/* هيدر الصفحة */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            color: "primary.main",
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <BusinessIcon fontSize="large" /> إدارة الموظفين
        </Typography>
        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
          onClick={handleOpenAdd}
          sx={{ px: 3, borderRadius: 2 }}
        >
          إضافة موظف
        </Button>
      </Box>

      {/* قسم البحث والفلترة */}
      <Card sx={{ mb: 3, borderRadius: 2 }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} md={8}>
              <TextField
                fullWidth
                placeholder="ابحث بالاسم أو رقم الهوية..."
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

      {/* الجدول مع تحميل موضعي */}
      <TableContainer
        component={Paper}
        elevation={3}
        sx={{ borderRadius: 2, position: "relative", overflow: "hidden" }}
      >
        {(loadingEmployees || isAnyActionLoading) && (
          <LinearProgress
            sx={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 }}
          />
        )}

        <Table>
          <TableHead sx={{ bgcolor: "primary.dark" }}>
            <TableRow>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                المعرف
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                الاسم الكامل
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                الهيئة
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                البريد الإلكتروني
              </TableCell>
              <TableCell
                sx={{ color: "white", fontWeight: "bold" }}
                align="center"
              >
                الإجراءات
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredEmployees.map((emp) => (
              <TableRow key={emp.id} hover>
                <TableCell>#{emp.id}</TableCell>
                <TableCell sx={{ fontWeight: 500 }}>
                  {emp.firstName} {emp.lastName}
                </TableCell>
                <TableCell>
                  <Chip
                    label={getAgencyName(emp.agency_id)}
                    size="small"
                    color="info"
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>{emp.email}</TableCell>
                <TableCell align="center">
                  <Stack direction="row" spacing={1} justifyContent="center">
                    <Tooltip title="تعديل">
                      <IconButton
                        color="primary"
                        onClick={() => handleOpenEdit(emp)}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="حذف">
                      <IconButton
                        color="error"
                        onClick={() => handleOpenDelete(emp)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
            {filteredEmployees.length === 0 && !loadingEmployees && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                  لا يوجد موظفين حالياً
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* نافذة الإضافة/التعديل */}
      <Dialog
        open={open}
        onClose={() => !isAnyActionLoading && setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle
          sx={{
            bgcolor: editMode ? "warning.dark" : "primary.main",
            color: "white",
            mb: 2,
          }}
        >
          {editMode ? "تعديل بيانات الموظف" : "تسجيل موظف جديد"}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <Stack direction="row" spacing={2}>
              <TextField
                fullWidth
                label="الاسم الأول"
                value={newEmp.firstName}
                onChange={(e) =>
                  setNewEmp({ ...newEmp, firstName: e.target.value })
                }
              />
              <TextField
                fullWidth
                label="الاسم الأخير"
                value={newEmp.lastName}
                onChange={(e) =>
                  setNewEmp({ ...newEmp, lastName: e.target.value })
                }
              />
            </Stack>
            <TextField
              fullWidth
              label="رقم الهوية"
              value={newEmp.cardId}
              onChange={(e) => setNewEmp({ ...newEmp, cardId: e.target.value })}
            />
            <TextField
              fullWidth
              label="البريد الإلكتروني"
              value={newEmp.email}
              onChange={(e) => setNewEmp({ ...newEmp, email: e.target.value })}
            />
            {!editMode && (
              <TextField
                fullWidth
                type="password"
                label="كلمة المرور"
                onChange={(e) =>
                  setNewEmp({ ...newEmp, password: e.target.value })
                }
              />
            )}
            <FormControl fullWidth>
              <InputLabel>الهيئة التابع لها</InputLabel>
              <Select
                value={newEmp.agency_id}
                label="الهيئة التابع لها"
                onChange={(e) =>
                  setNewEmp({ ...newEmp, agency_id: e.target.value })
                }
              >
                {agencies.map((a) => (
                  <MenuItem key={a.id} value={a.id}>
                    {a.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={() => setOpen(false)}
            disabled={addMutation.isPending}
          >
            إلغاء
          </Button>
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={addMutation.isPending || !newEmp.firstName}
            color={editMode ? "warning" : "primary"}
          >
            {addMutation.isPending ? (
              <CircularProgress size={24} color="inherit" />
            ) : editMode ? (
              "تحديث"
            ) : (
              "حفظ الموظف"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* نافذة تأكيد الحذف الاحترافية */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => !deleteMutation.isPending && setDeleteDialogOpen(false)}
        PaperProps={{ sx: { borderRadius: 2 } }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            color: "error.main",
          }}
        >
          <WarningAmberIcon color="error" /> تأكيد حذف الموظف
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            هل أنت متأكد من حذف الموظف{" "}
            <strong>
              "{empToDelete?.firstName} {empToDelete?.lastName}"
            </strong>
            ؟
            <br />
            هذا الإجراء سيؤدي لإبطال صلاحيات الدخول الخاصة به نهائياً.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2, px: 3 }}>
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            disabled={deleteMutation.isPending}
          >
            تراجع
          </Button>
          <Button
            onClick={() => deleteMutation.mutate(empToDelete?.id)}
            variant="contained"
            color="error"
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending ? "جاري الحذف..." : "تأكيد الحذف"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default EmployeesPage;
