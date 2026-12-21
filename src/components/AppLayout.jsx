import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BriefcaseBusiness, LayoutDashboard, LogOut, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">A</span><span>ApplyWise</span></div>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav">
          <NavLink to="/dashboard"><LayoutDashboard size={18} /> Dashboard</NavLink>
          <NavLink to="/applications"><BriefcaseBusiness size={18} /> Applications</NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="profile"><span className="avatar"><UserRound size={17} /></span><span><b>{user?.name || 'User'}</b><small>{user?.email}</small></span></div>
          <button className="logout-button" onClick={handleLogout}><LogOut size={17} /> Sign out</button>
        </div>
      </aside>
      <main className="main-area"><Outlet /></main>
    </div>
  );
}
