import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import LoginPage from './pages/LoginPage';
import AdminLayout from './layouts/AdminLayout';
import AgenciesPage from './pages/AgenciesPage';
import EmployeesPage from './pages/EmployeesPage';
import ComplaintsPage from './pages/ComplaintsPage';
import DashboardHome from './pages/DashboardHome';
import SystemLogsPage from './pages/SystemLogsPage';
import UsersPage from './pages/UsersPage';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { SnackbarProvider } from 'notistack';

// 2. إنشاء "عميل الكاش" (Query Client) وتخصيص إعداداته
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // البيانات تعتبر "طازجة" لمدة 5 دقائق، لن يتم إعادة طلبها من السيرفر خلال هذه المدة
      staleTime: 1000 * 60 * 5,
      // الاحتفاظ بالبيانات في الذاكرة لمدة 30 دقيقة حتى لو لم تكن مستخدمة
      cacheTime: 1000 * 60 * 30,
      // عدم إعادة جلب البيانات بمجرد الضغط على نافذة المتصفح (لتقليل الطلبات)
      refetchOnWindowFocus: false,
      // إعادة المحاولة لمرة واحدة فقط في حال فشل الطلب
      retry: 1,
    },
  },
});

function App() {
  return (
    <SnackbarProvider maxSnack={3} anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <Router>
            <Routes>
              {/* المسار الرئيسي يوجه لتسجيل الدخول */}
              <Route path="/" element={<Navigate to="/login" />} />

              <Route path="/login" element={<LoginPage />} />

              {/* مسارات الأدمن المحمية */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<DashboardHome />} />
                {/* صفحة إدارة الهيئات */}
                <Route path="agencies" element={<AgenciesPage />} />
                {/* صفحة إدارة الموظفين */}
                <Route path="employees" element={<EmployeesPage />} />

                <Route path="users" element={<UsersPage />} />
                {/* صفحة إدارة الشكاوي */}
                <Route path="complaints" element={<ComplaintsPage />} />
                {/* صفحة إدارة الإحصائيات */}
                <Route path="logs" element={<SystemLogsPage />} />
              </Route>
            </Routes>
          </Router>
        </ThemeProvider>
        {/* تساعدك على رؤية البيانات المخزنة وحالتها */}
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </SnackbarProvider>
  );
}

export default App;