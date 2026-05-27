import { useEffect, useState } from 'react';
import api from '../services/api';

const empty = { fullName: '', email: '', gender: 'Male', phone: '', address: '',
  position: '', department: '', salary: 0, dateOfBirth: '', joiningDate: '' };

export default function Employees() {
  const [list, setList] = useState([]);
  const [depts, setDepts] = useState([]);
  const [q, setQ] = useState('');
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [show, setShow] = useState(false);

  const load = async () => {
    const { data } = await api.get('/employees', { params: { q } });
    setList(data);
  };
  useEffect(() => { load(); }, [q]);
  useEffect(() => { api.get('/departments').then(r => setDepts(r.data)); }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (editing) await api.put(`/employees/${editing}`, form);
    else await api.post('/employees', form);
    setForm(empty); setEditing(null); setShow(false); load();
  };

  const edit = (e) => {
    setEditing(e._id);
    setForm({ ...empty, ...e, department: e.department?._id || '' });
    setShow(true);
  };

  const del = async (id) => { if (confirm('Delete?')) { await api.delete(`/employees/${id}`); load(); } };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Employees</h1>
        <div className="flex gap-2">
          <input className="input" placeholder="Search..." value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="btn btn-primary" onClick={() => { setForm(empty); setEditing(null); setShow(true); }}>+ Add</button>
        </div>
      </div>

      <div className="card overflow-auto">
        <table className="table">
          <thead><tr><th>Name</th><th>Email</th><th>Position</th><th>Department</th><th>Salary</th><th></th></tr></thead>
          <tbody>
            {list.map(e => (
              <tr key={e._id}>
                <td>{e.fullName}</td><td>{e.email}</td><td>{e.position}</td>
                <td>{e.department?.name || '-'}</td><td>${e.salary}</td>
                <td className="text-right">
                  <button className="text-indigo-600 mr-2" onClick={() => edit(e)}>Edit</button>
                  <button className="text-red-600" onClick={() => del(e._id)}>Delete</button>
                </td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan={6} className="text-center py-4 text-slate-500">No employees</td></tr>}
          </tbody>
        </table>
      </div>

      {show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setShow(false)}>
          <div className="card w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-4">{editing ? 'Edit' : 'Add'} Employee</h2>
            <form onSubmit={submit} className="grid grid-cols-2 gap-3">
              <input className="input col-span-2" placeholder="Full Name" required value={form.fullName} onChange={(e) => setForm({...form, fullName: e.target.value})} />
              <input className="input" placeholder="Email" type="email" required value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
              <input className="input" placeholder="Phone" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
              <select className="input" value={form.gender} onChange={(e) => setForm({...form, gender: e.target.value})}>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
              <select className="input" value={form.department} onChange={(e) => setForm({...form, department: e.target.value})}>
                <option value="">-- Department --</option>
                {depts.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
              </select>
              <input className="input" placeholder="Position" value={form.position} onChange={(e) => setForm({...form, position: e.target.value})} />
              <input className="input" type="number" placeholder="Salary" value={form.salary} onChange={(e) => setForm({...form, salary: e.target.value})} />
              <input className="input" type="date" value={form.dateOfBirth?.slice(0,10) || ''} onChange={(e) => setForm({...form, dateOfBirth: e.target.value})} />
              <input className="input" type="date" value={form.joiningDate?.slice(0,10) || ''} onChange={(e) => setForm({...form, joiningDate: e.target.value})} />
              <input className="input col-span-2" placeholder="Address" value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} />
              <div className="col-span-2 flex justify-end gap-2">
                <button type="button" className="btn btn-outline" onClick={() => setShow(false)}>Cancel</button>
                <button className="btn btn-primary">{editing ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
