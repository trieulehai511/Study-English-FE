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
        <nav style={{ padding: '1rem', background: '#f0f0f0', marginBottom: '1rem' }}>
            <Link to="/teachers" style={{ marginRight: '1rem' }}>Giáo viên</Link>

            {token ? (
                <>
                    {/* Thêm link mới ở đây */}
                    <Link to="/my-bookings" style={{ marginRight: '1rem' }}>Lịch hẹn của tôi</Link>
                    <button onClick={handleLogout}>Đăng xuất</button>
                </>
            ) : (
                <>
                    <Link to="/login" style={{ marginRight: '1rem' }}>Đăng nhập</Link>
                    <Link to="/register">Đăng ký</Link>
                </>
            )}
        </nav>
    );
}

export default Navbar;