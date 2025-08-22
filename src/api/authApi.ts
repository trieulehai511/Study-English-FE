import type { RegisterData } from '../types';
import apiClient from './apiClient';

export const loginUser = (data: any) => {
    return apiClient.post('/auth/login', data);
};

export const registerUser = (data: RegisterData) => { 
  return apiClient.post('/auth/register', data);
};


