import axiosInstance from '../axiosInstance';

// جلب كافة الهيئات
// Postman: All -> get agencies
export const getAllAgencies = () => {
  return axiosInstance.get('/agencies');
};

// إضافة هيئة جديدة
// Postman: Admin -> Add agency
// Data: { name, description }
export const addAgency = (agencyData) => {
  return axiosInstance.post('/agencies', agencyData);
};

// حذف هيئة
// Postman: Admin -> Delete Agency
export const deleteAgency = (id) => {
  return axiosInstance.delete(`/agencies/${id}`);
};