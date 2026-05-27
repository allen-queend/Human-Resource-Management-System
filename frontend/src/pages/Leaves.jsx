import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Leaves() {
  const { user } = useAuth();
  const isHR = user?.role === 'Administrator' || user?.role === 'HR Manager';
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ type: 'Annual', from: '', to: '', reason: '' });

  const load = async () => setList((await api.get(isHR ? '/leaves' : '/leaves/me')).data);
  useEffect(() => { load(); }, []);

  const submit = async (e) => { e.preventDefault(); await api.post('/leaves', form); setForm({ type:'Annual',from:'',to:'',reason:'' }); load(); };
  const decide = async (id, action) => { await api.put(`/leaves/${id}/${action}`); load(); };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Leave Management</h1>
      {!isHR && (
        <form className="card mb-4 grid md:grid-cols-5 gap-2" onSubmit={submit}>
          <select className="input" value={form.type} onChange={(e) => setForm({...form, type: e.target.value})}>
            <option>Annual</option><option>Sick</option><option>Maternity</option><option>Emergency</option>
          </select>
          <input className="input" type="date" required value={form.from} onChange={(e) => setForm({...form, from: e.target.value})} />
          <input className="input" type="date" required value={form.to} onChange={(e) => setForm({...form, to: e.target.value})} />
          <input className="input" placeholder="Reason" value={form.reason} onChange={(e) => setForm({...form, reason: e.target.value})} />
          <button className="btn btn-primary">Apply</button>
        </form>
      )}
      <div className="card overflow-auto">
        <table className="table">
          <thead><tr>{isHR && <th>Employee</th>}<th>Type</th><th>From</th><th>To</th><th>Reason</th><th>Status</th>{isHR && <th></th>}</tr></thead>
          <tbody>
            {list.map(l => (
              <tr key={l._id}>
                {isHR && <td>{l.employee?.fullName}</td>}
                <td>{l.type}</td>
                <td>{new Date(l.from).toLocaleDateString()}</td>
                <td>{new Date(l.to).toLocaleDateString()}</td>
                <td>{l.reason}</td>
                <td><span className={`px-2 py-1 rounded text-xs ${l.status==='Approved'?'bg-green-100 text-green-700':l.status==='Rejected'?'bg-red-100 text-red-700':'bg-amber-100 text-amber-700'}`}>{l.status}</span></td>
                {isHR && <td className="text-right">
                  {l.status === 'Pending' && (<>
                    <button className="text-green-600 mr-2" onClick={() => decide(l._id, 'approve')}>Approve</button>
                    <button className="text-red-600" onClick={() => decide(l._id, 'reject')}>Reject</button>
                  </>)}
                </td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
