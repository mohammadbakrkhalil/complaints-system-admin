import axiosInstance from '../axiosInstance';

// جلب إحصائيات لوحة التحكم (الموجودة في البوستمان تحت اسم dashboard)
// URL: /api/system-logs/statistics
export const getStatistics = () => {
  return axiosInstance.get('/system-logs/statistics');
};

// جلب سجلات النظام (Logs)
// URL: /api/system-logs
export const getSystemLogs = () => {
  return axiosInstance.get('/system-logs');
};