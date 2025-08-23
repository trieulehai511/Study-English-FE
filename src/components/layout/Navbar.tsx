import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Navbar() {
    const { token, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="header">
            <div
                className="container"
                style={{
                    height: 64,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                {/* Logo */}
                <Link
                    to="/"
                    style={{
                        fontWeight: 800,
                        fontSize: 20,
                        textDecoration: 'none',
                        color: 'var(--text)',
                    }}
                >
                    Study<span style={{ color: 'var(--brand)' }}>English</span>
                </Link>

                {/* Navigation */}
                <nav style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                    <Link
                        to="/teachers"
                        style={{ color: 'var(--text)', textDecoration: 'none' }}
                    >
                        Giáo viên
                    </Link>

                    {token ? (
                        <>
                            <Link
                                to="/my-bookings"
                                style={{ color: 'var(--text)', textDecoration: 'none' }}
                            >
                                Lịch hẹn của tôi
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="btn btn-primary"
                                style={{ padding: '6px 14px' }}
                            >
                                Đăng xuất
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-ghost">
                                Đăng nhập
                            </Link>
                            <Link to="/register" className="btn btn-primary">
                                Đăng ký
                            </Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}

export default Navbar;
