import apiClient from './apiClient';


export const getAllTeachers = () => {
  return apiClient.get('/teacher');
};

export const getTeacherById = (id: number) => {
  return apiClient.get(`/teacher/${id}`);
};