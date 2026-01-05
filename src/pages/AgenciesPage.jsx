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
  InputAdornment,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  Tooltip,
  LinearProgress,
  DialogContentText,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import BusinessIcon from "@mui/icons-material/Business";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

import {
  getAllAgencies,
  addAgency,
  deleteAgency,
} from "../api/services/agencyService";

const AgenciesPage = () => {
  const queryClient = useQueryClient();
  const { enqueueSnackbar } = useSnackbar();
  const [searchTerm, setSearchTerm] = useState("");

  // حالات النوافذ
  const [open, setOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [agencyToDelete, setAgencyToDelete] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [formData, setFormData] = useState({ name: "", description: "" });

  // 1. جلب البيانات
  const { data: agencies = [], isLoading } = useQuery({
    queryKey: ["agencies"],
    queryFn: async () => {
      const response = await getAllAgencies();
      return Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
    },
  });

  // 2. ميوتايشن الإضافة
  const addMutation = useMutation({
    mutationFn: addAgency,
    onSuccess: () => {
      enqueueSnackbar("تمت إضافة الهيئة بنجاح", { variant: "success" });
      queryClient.invalidateQueries(["agencies"]);
      setOpen(false);
    },
    onError: () => enqueueSnackbar("فشلت عملية الإضافة", { variant: "error" }),
  });

  // 3. ميوتايشن الحذف
  const deleteMutation = useMutation({
    mutationFn: deleteAgency,
    onSuccess: () => {
      enqueueSnackbar("تم حذف الهيئة بنجاح", { variant: "success" });
      queryClient.invalidateQueries(["agencies"]);
      setDeleteDialogOpen(false);
      setAgencyToDelete(null);
    },
    onError: () => enqueueSnackbar("خطأ أثناء الحذف", { variant: "error" }),
  });

  const handleOpenAdd = () => {
    setEditMode(false);
    setFormData({ name: "", description: "" });
    setOpen(true);
  };

  const handleOpenEdit = (agency) => {
    setEditMode(true);
    setSelectedId(agency.id);
    setFormData({ name: agency.name, description: agency.description });
    setOpen(true);
  };

  const handleOpenDelete = (agency) => {
    setAgencyToDelete(agency);
    setDeleteDialogOpen(true);
  };

  const handleSave = () => {
    if (editMode) {
      enqueueSnackbar("تعديل الـ API غير مفعل حالياً", { variant: "info" });
      setOpen(false);
    } else {
      addMutation.mutate(formData);
    }
  };

  const filteredAgencies = agencies.filter(
    (a) =>
      a.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <BusinessIcon fontSize="large" /> الهيئات الحكومية
        </Typography>
        <Button
          variant="contained"
          size="large"
          startIcon={<AddIcon />}
          onClick={handleOpenAdd}
          sx={{ borderRadius: 2, px: 4 }}
        >
          إضافة هيئة
        </Button>
      </Box>

      {/* شريط البحث */}
      <Card sx={{ mb: 3, borderRadius: 2 }}>
        <CardContent sx={{ py: 2 }}>
          <TextField
            fullWidth
            placeholder="ابحث باسم الهيئة أو الوصف..."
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

      {/* الجدول مع تحميل موضعي */}
      <TableContainer
        component={Paper}
        elevation={3}
        sx={{ borderRadius: 2, position: "relative", overflow: "hidden" }}
      >
        {/* شريط تحميل علوي نحيف يظهر عند أي عملية تحديث أو حذف أو إضافة */}
        {(isLoading || deleteMutation.isPending || addMutation.isPending) && (
          <LinearProgress
            sx={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 }}
          />
        )}

        {/* طبقة شفافة تمنع التفاعل مع الجدول أثناء التحذف فقط لزيادة التركيز */}
        {deleteMutation.isPending && (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              bgcolor: "rgba(255,255,255,0.4)",
              zIndex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CircularProgress size={30} />
          </Box>
        )}

        <Table>
          <TableHead sx={{ bgcolor: "primary.dark" }}>
            <TableRow>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                المعرف
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                اسم الجهة
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                الوصف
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
            {filteredAgencies.map((agency) => (
              <TableRow key={agency.id} hover>
                <TableCell>#{agency.id}</TableCell>
                <TableCell sx={{ fontWeight: 600, color: "primary.main" }}>
                  {agency.name}
                </TableCell>
                <TableCell sx={{ color: "text.secondary", maxWidth: 300 }}>
                  {agency.description}
                </TableCell>
                <TableCell align="center">
                  <Stack direction="row" spacing={1} justifyContent="center">
                    <Tooltip title="تعديل">
                      <IconButton
                        color="info"
                        onClick={() => handleOpenEdit(agency)}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="حذف">
                      <IconButton
                        color="error"
                        onClick={() => handleOpenDelete(agency)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
            {filteredAgencies.length === 0 && !isLoading && (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                  لا توجد بيانات
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* نافذة الإضافة/التعديل */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle
          sx={{
            bgcolor: editMode ? "info.dark" : "primary.main",
            color: "white",
          }}
        >
          {editMode ? `تعديل: ${formData.name}` : "إضافة هيئة جديدة"}
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <TextField
              label="اسم الهيئة"
              fullWidth
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <TextField
              label="الوصف"
              fullWidth
              multiline
              rows={3}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpen(false)} color="inherit">
            إلغاء
          </Button>
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={addMutation.isPending || !formData.name}
          >
            {addMutation.isPending
              ? "جاري الحفظ..."
              : editMode
              ? "تحديث"
              : "إضافة"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* نافذة تأكيد الحذف الاحترافية */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => !deleteMutation.isPending && setDeleteDialogOpen(false)}
        PaperProps={{ sx: { borderRadius: 2, p: 1 } }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            color: "error.main",
          }}
        >
          <WarningAmberIcon /> تأكيد الحذف
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            هل أنت متأكد من رغبتك في حذف هيئة{" "}
            <strong>"{agencyToDelete?.name}"</strong>؟ هذا الإجراء سيؤدي لإزالة
            البيانات نهائياً ولا يمكن التراجع عنه.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ pb: 2, px: 3 }}>
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            disabled={deleteMutation.isPending}
          >
            إلغاء
          </Button>
          <Button
            onClick={() => deleteMutation.mutate(agencyToDelete?.id)}
            variant="contained"
            color="error"
            autoFocus
            disabled={deleteMutation.isPending}
            startIcon={
              deleteMutation.isPending && (
                <CircularProgress size={20} color="inherit" />
              )
            }
          >
            {deleteMutation.isPending ? "جاري الحذف..." : "تأكيد الحذف"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AgenciesPage;
