import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Attendance() {
  const { user } = useAuth();
  const isHR = user?.role === 'Administrator' || user?.role === 'HR Manager';
  const [list, setList] = useState([]);

  const load = async () => {
    const url = isHR ? '/attendance' : '/attendance/me';
    setList((await api.get(url)).data);
  };
  useEffect(() => { load(); }, []);

  const action = async (kind) => { await api.post(`/attendance/${kind}`); load(); };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Attendance</h1>
      {!isHR && (
        <div className="card mb-4 flex gap-2">
          <button className="btn btn-primary" onClick={() => action('check-in')}>Check In</button>
          <button className="btn btn-outline" onClick={() => action('check-out')}>Check Out</button>
        </div>
      )}
      <div className="card overflow-auto">
        <table className="table">
          <thead><tr><th>Date</th>{isHR && <th>Employee</th>}<th>Check In</th><th>Check Out</th><th>Late</th><th>Status</th></tr></thead>
          <tbody>
            {list.map(a => (
              <tr key={a._id}>
                <td>{a.date}</td>
                {isHR && <td>{a.employee?.fullName || '-'}</td>}
                <td>{a.checkIn ? new Date(a.checkIn).toLocaleTimeString() : '-'}</td>
                <td>{a.checkOut ? new Date(a.checkOut).toLocaleTimeString() : '-'}</td>
                <td>{a.late ? 'Yes' : 'No'}</td>
                <td>{a.status}</td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan={6} className="text-center py-4 text-slate-500">No records</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
