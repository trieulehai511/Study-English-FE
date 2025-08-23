import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/authApi';
import type { RegisterData } from '../types';

export default function RegisterPage() {
    const [formData, setFormData] = useState<RegisterData>({
        name: '',
        email: '',
        password: '',
    });
    const [showPw, setShowPw] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        if (submitting) return;

        setError(null);

        if (formData.password.length < 6) {
            setError('Mật khẩu phải có ít nhất 6 ký tự.');
            return;
        }

        try {
            setSubmitting(true);
            await registerUser(formData);
            alert('Đăng ký thành công! Vui lòng đăng nhập.');
            navigate('/login');
        } catch (err: any) {
            if (err?.response?.data?.message) setError(err.response.data.message);
            else setError('Đã có lỗi xảy ra. Vui lòng thử lại.');
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="auth-wrap">
            <div className="auth-card">
                {/* Header */}
                <div style={{ marginBottom: 16, textAlign: 'center' }}>
                    <h1 style={{ margin: 0, fontSize: 26, fontWeight: 900 }}>Đăng ký tài khoản</h1>
                    <p style={{ margin: '6px 0 0', color: 'var(--muted)' }}>
                        Tạo tài khoản mới để bắt đầu học với giáo viên phù hợp.
                    </p>
                </div>

                {/* Alert lỗi */}
                {error && (
                    <div
                        role="alert"
                        style={{
                            marginBottom: 12,
                            padding: '10px 12px',
                            borderRadius: 12,
                            border: '1px solid #fecaca',
                            background: '#fee2e2',
                            color: '#991b1b',
                            fontSize: 14,
                        }}
                    >
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleRegister} style={{ display: 'grid', gap: 14 }}>
                    <div className="form-row">
                        <label className="label" htmlFor="name">Họ và tên</label>
                        <input
                            id="name"
                            className="input"
                            type="text"
                            name="name"
                            placeholder="Nguyễn Văn A"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            autoComplete="name"
                        />
                    </div>

                    <div className="form-row">
                        <label className="label" htmlFor="email">Email</label>
                        <input
                            id="email"
                            className="input"
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            autoComplete="email"
                        />
                    </div>

                    <div className="form-row">
                        <label className="label" htmlFor="password">Mật khẩu</label>
                        <div className="input-wrapper">
                            <input
                                id="password"
                                className="input"
                                type={showPw ? 'text' : 'password'}
                                name="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                autoComplete="new-password"
                            />
                            <button
                                type="button"
                                className="toggle"
                                onClick={() => setShowPw(s => !s)}
                                aria-label={showPw ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                            >
                                {showPw ? 'Ẩn' : 'Hiện'}
                            </button>
                        </div>
                        <small style={{ color: 'var(--muted)' }}>
                            Tối thiểu 6 ký tự. Nên có chữ hoa, số để tăng bảo mật.
                        </small>
                    </div>

                    <button className="btn btn-primary block" type="submit" disabled={submitting}>
                        {submitting ? 'Đang tạo tài khoản…' : 'Đăng ký'}
                    </button>
                </form>

                <p style={{ marginTop: 16, fontSize: 14, color: 'var(--muted)', textAlign: 'center' }}>
                    Đã có tài khoản?{' '}
                    <Link to="/login" style={{ color: 'var(--brand)', textDecoration: 'none' }}>
                        Đăng nhập
                    </Link>
                </p>
            </div>
        </div>
    );
}
