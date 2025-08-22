import apiClient from './apiClient';

export const getAvailabilitiesByTeacherId = (teacherId: number) => {
  return apiClient.get(`/availability/teacher/${teacherId}`);
};
