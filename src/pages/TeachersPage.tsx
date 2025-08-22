import { useState, useEffect } from 'react';
import { getAllTeachers } from '../api/teacherApi';
import { Link } from 'react-router-dom';

interface Teacher {
    id: number;
    name: string;
    email: string;
    teacherProfile?: {
        bio: string;
        specialties: string[];
    };
}

function TeachersPage() {
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTeachers = async () => {
            try {
                const response = await getAllTeachers();
                setTeachers(response.data);
            } catch (err) {
                setError('Không thể tải danh sách giáo viên.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchTeachers();
    }, []);

    if (loading) return <p>Đang tải danh sách giáo viên...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div>
            <h1>Danh sách giáo viên</h1>
            {teachers.length === 0 ? (
                <p>Hiện chưa có giáo viên nào.</p>
            ) : (
                <ul>
                    {teachers.map((teacher) => (
                        <li key={teacher.id}>
                            <Link to={`/teachers/${teacher.id}`}>
                                <strong>{teacher.name}</strong> - {teacher.email}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default TeachersPage;