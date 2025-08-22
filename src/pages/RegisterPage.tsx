import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../api/authApi';
import type { RegisterData } from '../types'; 


function RegisterPage() {
    const [formData, setFormData] = useState<RegisterData>({
        name: '',
        email: '',
        password: '',
    });
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const handleRegister = async (event: React.FormEvent) => {
        event.preventDefault();
        setError(null);

        if (formData.password.length < 6) {
            setError('Mật khẩu phải có ít nhất 6 ký tự.');
            return;
        }

        try {
            await registerUser(formData); // Gửi thẳng object formData đi
            alert('Đăng ký thành công! Vui lòng đăng nhập.');
            navigate('/login');
        } catch (err: any) {
            if (err.response?.data?.message) {
                setError(err.response.data.message);
            } else {
                setError('Đã có lỗi xảy ra. Vui lòng thử lại.');
            }
            console.error(err);
        }
    };

    return (
        <div>
            <h1>Đăng ký tài khoản</h1>
            <form onSubmit={handleRegister}>
                <div>
                    <label>Họ và tên:</label>
                    <input
                        type="text"
                        name="name" // Thêm name attribute
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email" // Thêm name attribute
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Mật khẩu:</label>
                    <input
                        type="password"
                        name="password" // Thêm name attribute
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit">Đăng ký</button>
            </form>
        </div>
    );
}

export default RegisterPage;