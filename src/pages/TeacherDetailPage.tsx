import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getTeacherById } from '../api/teacherApi';
import { getAvailabilitiesByTeacherId } from '../api/availabilityApi'; // Import mới
import { createTrialBooking } from '../api/bookingApi'; // Import mới
import type { Teacher, Availability } from '../types'; // Cần cập nhật file types

function TeacherDetailPage() {
    const { id } = useParams<{ id: string }>();
    const [teacher, setTeacher] = useState<Teacher | null>(null);
    const [availabilities, setAvailabilities] = useState<Availability[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTeacherDetails = async () => {
            if (!id) return;
            try {
                const teacherId = parseInt(id, 10);
                // Gọi song song 2 API để tải nhanh hơn
                const [teacherResponse, availabilityResponse] = await Promise.all([
                    getTeacherById(teacherId),
                    getAvailabilitiesByTeacherId(teacherId),
                ]);
                setTeacher(teacherResponse.data);
                setAvailabilities(availabilityResponse.data);
            } catch (err) {
                setError('Không thể tải thông tin chi tiết.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchTeacherDetails();
    }, [id]);

    // Hàm xử lý khi nhấn nút đặt lịch
    const handleBooking = async (startTime: string) => {
        if (!teacher) return;
        try {
            await createTrialBooking({ teacherId: teacher.id, startTime });
            alert('Đặt lịch thành công! Giáo viên sẽ sớm xác nhận.');
            // Tùy chọn: Tải lại danh sách lịch rảnh để cập nhật UI
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || 'Không thể đặt lịch. Vui lòng thử lại.';
            alert(`Lỗi: ${errorMessage}`);
        }
    };

    if (loading) return <p>Đang tải thông tin...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div>
            {teacher ? (
                <>
                    <h1>{teacher.name}</h1>
                    <p>Email: {teacher.email}</p>
                    <p><strong>Giới thiệu:</strong> {teacher.teacherProfile?.bio}</p>
                    <p><strong>Chuyên môn:</strong> {teacher.teacherProfile?.specialties?.join(', ')}</p>

                    <hr />
                    <h3>Các khung giờ có thể đặt lịch:</h3>
                    {availabilities.length > 0 ? (
                        <ul>
                            {availabilities.map((slot) => (
                                <li key={slot.id}>
                                    {new Date(slot.startTime).toLocaleString()} - {new Date(slot.endTime).toLocaleString()}
                                    <button
                                        onClick={() => handleBooking(slot.startTime)}
                                        style={{ marginLeft: '1rem' }}
                                    >
                                        Đặt lịch
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>Giáo viên chưa có lịch rảnh.</p>
                    )}
                </>
            ) : (
                <p>Không có thông tin giáo viên.</p>
            )}
        </div>
    );
}

export default TeacherDetailPage;