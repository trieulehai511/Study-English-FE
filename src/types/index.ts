export interface RegisterData {
    name: string;
    email: string;
    password: string;
}

export interface TeacherProfile {
    id: number;
    bio: string;
    specialties: string[];
    videoIntroUrl: string;
    userId: number;
}

export interface Teacher {
    id: number;
    name: string;
    email: string;
    role: 'teacher' | 'student';
    teacherProfile?: TeacherProfile;
}

export interface Availability {
    id: number;
    startTime: string;
    endTime: string;
}

export interface Booking {
    id: number;
    startTime: string;
    endTime: string;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    isTrial: boolean;
    student: { id: number; name: string };
    teacher: { id: number; name: string };
}