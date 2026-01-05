import axiosInstance from '../axiosInstance';

// جلب جميع الشكاوى (الخاصة بالأدمن)
// Postman: Admin -> Get all complaints
export const getAllComplaints = () => {
  return axiosInstance.get('/allcomplaints');
};

// جلب الشكاوى الخاصة بوكالة الموظف (إذا كنت ستستخدم لوحة للموظف لاحقاً)
// Postman: All -> Get complaints on agincy
export const getAgencyComplaints = () => {
  return axiosInstance.get('/complaints');
};

// تغيير حالة الشكوى (قبول، رفض، جاري العمل)
// Postman: Employee -> Change status
// Data: { status: "in_progress" | "resolved" | "rejected" }
export const updateComplaintStatus = (id, statusData) => {
  return axiosInstance.post(`/complaints/${id}/status`, statusData);
};

// جلب سجل حركات الشكوى (History)
// Postman: All -> get history of complaint
export const getComplaintHistory = (id) => {
  return axiosInstance.get(`/complaints/${id}/history`);
};

// جلب تعليقات شكوى معينة
// Postman: All -> get comments of complaint
export const getComplaintComments = (id) => {
  return axiosInstance.get(`/complaints/${id}/comments`);
};

// إضافة تعليق جديد على شكوى
// Postman: All -> Add comment
// Data: { content }
export const addComment = (id, commentData) => {
  return axiosInstance.post(`/comments/${id}`, commentData);
};

// تعيين الشكوى لنفسي (الموظف/الأدمن)
// Postman: assignToMe
export const assignComplaintToMe = (id) => {
  return axiosInstance.post(`/complaints/${id}/assignToMe`);
};

// تحرير الشكوى (Release)
// Postman: Release
export const releaseComplaint = (id) => {
  return axiosInstance.post(`/complaints/${id}/release`);
};