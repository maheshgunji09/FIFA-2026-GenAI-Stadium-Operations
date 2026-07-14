import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Header from './Header.jsx';
import './Layout.css';

export default function Layout() {
  const location = useLocation();
  const isStaff = location.pathname.startsWith('/staff');

  return (
    <div className="layout">
      <Sidebar isStaff={isStaff} />
      <div className="layout-main">
        <Header isStaff={isStaff} />
        <main className="layout-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
