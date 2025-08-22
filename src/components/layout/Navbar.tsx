import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Navbar() {
    const { token, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout(); // Xóa token khỏi state và localStorage
        navigate('/login'); // Chuyển hướng về trang đăng nhập
    };

    return (
        <nav style={{ padding: '1rem', background: '#f0f0f0', marginBottom: '1rem' }}>
            <Link to="/teachers" style={{ marginRight: '1rem' }}>Giáo viên</Link>

            {token ? (
                // Nếu đã đăng nhập
                <button onClick={handleLogout}>Đăng xuất</button>
            ) : (
                // Nếu chưa đăng nhập
                <>
                    <Link to="/login" style={{ marginRight: '1rem' }}>Đăng nhập</Link>
                    <Link to="/register">Đăng ký</Link>
                </>
            )}
        </nav>
    );
}

export default Navbar;