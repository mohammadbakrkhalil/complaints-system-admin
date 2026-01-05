import axiosInstance from '../axiosInstance';

// جلب كافة المستخدمين (للعرض في الجدول)
// Postman: Admin -> Get all users
export const getAllUsers = () => {
  return axiosInstance.get('/users');
};

// إضافة موظف جديد
// Postman: Admin -> Add employee
// Data: { firstName, lastName, cardId, email, password, agency_id }
export const addEmployee = (employeeData) => {
  return axiosInstance.post('/addEmployee', employeeData);
};

// حذف مستخدم (سواء كان موظفاً أو مواطناً)
// Postman: Admin -> Delete user
export const deleteUser = (id) => {
  return axiosInstance.delete(`/users/${id}`);
};