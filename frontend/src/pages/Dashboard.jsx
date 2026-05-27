import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Stat = ({ label, value, color }) => (
  <div className="card">
    <div className="text-slate-500 text-sm">{label}</div>
    <div className={`text-3xl font-bold ${color || ''}`}>{value}</div>
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const [s, setS] = useState({ emp: 0, dep: 0, leaves: 0, late: 0 });

  useEffect(() => {
    (async () => {
      try {
        const [e, d, l, late] = await Promise.all([
          api.get('/employees').catch(() => ({ data: [] })),
          api.get('/departments').catch(() => ({ data: [] })),
          api.get('/leaves').catch(() => ({ data: [] })),
          api.get('/attendance/late').catch(() => ({ data: [] })),
        ]);
        setS({ emp: e.data.length, dep: d.data.length, leaves: l.data.length, late: late.data.length });
      } catch {}
    })();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Welcome, {user?.name}</h1>
      <p className="text-slate-500 mb-6">Role: {user?.role}</p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Stat label="Employees" value={s.emp} color="text-indigo-600" />
        <Stat label="Departments" value={s.dep} color="text-purple-600" />
        <Stat label="Leave Requests" value={s.leaves} color="text-amber-600" />
        <Stat label="Late Arrivals" value={s.late} color="text-red-600" />
      </div>
    </div>
  );
}
