import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../api/authApi';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = async (event: React.FormEvent) => {
        event.preventDefault();
        if (submitting) return;
        setError(null);
        setSubmitting(true);

        try {
            const res = await loginUser({ email, password });
            const token = res.data.access_token;
            login(token);
            navigate('/teachers');
        } catch (e) {
            setError('Email hoặc mật khẩu không đúng.');
            console.error(e);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="auth-wrap">
            <div className="auth-card">
                <div style={{ marginBottom: 16, textAlign: 'center' }}>
                    <h1 style={{ margin: 0, fontSize: 26, fontWeight: 900 }}>Đăng nhập</h1>
                    <p style={{ margin: '6px 0 0', color: 'var(--muted)' }}>
                        Chào mừng quay lại! Vui lòng nhập thông tin để tiếp tục.
                    </p>
                </div>

                {error && (
                    <div
                        role="alert"
                        style={{
                            marginBottom: 12, padding: '10px 12px', borderRadius: 12,
                            border: '1px solid #fecaca', background: '#fee2e2', color: '#991b1b', fontSize: 14
                        }}
                    >
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleLogin} style={{ display: 'grid', gap: 14 }}>
                    <div className="form-row">
                        <label className="label" htmlFor="email">Email</label>
                        <input
                            id="email"
                            className="input"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoComplete="email"
                        />
                    </div>

                    <div className="form-row">
                        <label className="label" htmlFor="password">Mật khẩu</label>

                        <div className="input-wrap">
                            <input
                                id="password"
                                className="input"
                                type={showPw ? 'text' : 'password'}
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="current-password"
                            />
                            <button
                                type="button"
                                className="toggle"
                                onClick={() => setShowPw((s) => !s)}
                                aria-label={showPw ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                            >
                                {showPw ? 'ẨN' : 'HIỆN'}
                            </button>
                        </div>
                    </div>




                    <div className="form-actions">
                        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--muted)' }}>
                            <input type="checkbox" style={{ accentColor: 'var(--brand)' }} /> Ghi nhớ đăng nhập
                        </label>
                        <a href="#" style={{ fontSize: 14, color: 'var(--brand)', textDecoration: 'none' }}>
                            Quên mật khẩu?
                        </a>
                    </div>

                    <button className="btn btn-primary block" type="submit" disabled={submitting} style={{ width: '100%' }}>
                        {submitting ? 'Đang xử lý…' : 'Đăng nhập'}
                    </button>
                </form>

                <p style={{ marginTop: 16, fontSize: 14, color: 'var(--muted)', textAlign: 'center' }}>
                    Chưa có tài khoản?{' '}
                    <Link to="/register" style={{ color: 'var(--brand)', textDecoration: 'none' }}>
                        Đăng ký ngay
                    </Link>
                </p>
            </div>
        </div>
    );
}
