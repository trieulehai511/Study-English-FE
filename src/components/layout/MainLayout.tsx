import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

function MainLayout() {
  return (
    <div>
      <Navbar />
      <main>
        {/* Outlet là nơi nội dung của các trang con sẽ được hiển thị */}
        <Outlet /> 
      </main>
    </div>
  );
}

export default MainLayout;