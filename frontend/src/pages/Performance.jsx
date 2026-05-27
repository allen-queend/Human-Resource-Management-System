import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Performance() {
  const { user } = useAuth();
  const isHR = user?.role === 'Administrator' || user?.role === 'HR Manager';
  const [list, setList] = useState([]);
  const [emps, setEmps] = useState([]);
  const [form, setForm] = useState({ employee:'', period:'', rating:5, comments:'' });

  const load = async () => setList((await api.get(isHR ? '/performance' : '/performance/me')).data);
  useEffect(() => { load(); if (isHR) api.get('/employees').then(r => setEmps(r.data)); }, []);

  const submit = async (e) => { e.preventDefault(); await api.post('/performance', form); setForm({employee:'',period:'',rating:5,comments:''}); load(); };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Performance</h1>
      {isHR && (
        <form className="card mb-4 grid md:grid-cols-4 gap-2" onSubmit={submit}>
          <select className="input" required value={form.employee} onChange={(e) => setForm({...form, employee: e.target.value})}>
            <option value="">-- Employee --</option>
            {emps.map(e => <option key={e._id} value={e._id}>{e.fullName}</option>)}
          </select>
          <input className="input" placeholder="Period e.g. Q1 2026" value={form.period} onChange={(e) => setForm({...form, period: e.target.value})} />
          <input className="input" type="number" min="1" max="5" value={form.rating} onChange={(e) => setForm({...form, rating: +e.target.value})} />
          <input className="input" placeholder="Comments" value={form.comments} onChange={(e) => setForm({...form, comments: e.target.value})} />
          <button className="md:col-span-4 btn btn-primary">Submit Evaluation</button>
        </form>
      )}
      <div className="card overflow-auto">
        <table className="table">
          <thead><tr>{isHR && <th>Employee</th>}<th>Period</th><th>Rating</th><th>Comments</th></tr></thead>
          <tbody>
            {list.map(p => (
              <tr key={p._id}>
                {isHR && <td>{p.employee?.fullName}</td>}
                <td>{p.period}</td>
                <td>{'★'.repeat(p.rating)}{'☆'.repeat(5 - p.rating)}</td>
                <td>{p.comments}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
