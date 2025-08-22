import apiClient from './apiClient';

interface CreateBookingData {
  teacherId: number;
  startTime: string;
}

export const createTrialBooking = (data: CreateBookingData) => {
  return apiClient.post('/bookings/trial', data);
};

export const getMyBookings = () => {
    return apiClient.get('/bookings/my-schedule');
};
