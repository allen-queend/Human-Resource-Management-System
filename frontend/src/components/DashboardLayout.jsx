import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const itemCls = ({ isActive }) =>
  `block px-4 py-2 rounded-lg ${isActive ? 'bg-indigo-600 text-white' : 'hover:bg-slate-100'}`;

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const isHR = user?.role === 'Administrator' || user?.role === 'HR Manager';

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-white border-r border-slate-200 p-4 flex flex-col">
        <h1 className="text-xl font-bold text-indigo-600 mb-6">HRMS</h1>
        <nav className="space-y-1 flex-1">
          <NavLink to="/dashboard" className={itemCls}>Dashboard</NavLink>
          {isHR && <NavLink to="/employees" className={itemCls}>Employees</NavLink>}
          {isHR && <NavLink to="/departments" className={itemCls}>Departments</NavLink>}
          <NavLink to="/attendance" className={itemCls}>Attendance</NavLink>
          <NavLink to="/leaves" className={itemCls}>Leaves</NavLink>
          <NavLink to="/payroll" className={itemCls}>Payroll</NavLink>
          <NavLink to="/performance" className={itemCls}>Performance</NavLink>
          {isHR && <NavLink to="/reports" className={itemCls}>Reports</NavLink>}
          <NavLink to="/profile" className={itemCls}>My Profile</NavLink>
        </nav>
        <div className="border-t pt-3 text-sm">
          <div className="font-semibold">{user?.name}</div>
          <div className="text-slate-500 mb-2">{user?.role}</div>
          <button className="btn btn-outline w-full" onClick={() => { logout(); nav('/login'); }}>
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 p-6 overflow-auto"><Outlet /></main>
    </div>
  );
}
