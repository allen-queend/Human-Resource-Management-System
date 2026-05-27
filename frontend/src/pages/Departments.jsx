import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Departments() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });

  const load = async () => setList((await api.get('/departments')).data);
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post('/departments', form);
    setForm({ name: '', description: '' }); load();
  };
  const del = async (id) => { if (confirm('Delete?')) { await api.delete(`/departments/${id}`); load(); } };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Departments</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <form className="card" onSubmit={submit}>
          <h2 className="font-semibold mb-3">Add Department</h2>
          <input className="input mb-2" placeholder="Name" required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
          <textarea className="input mb-2" placeholder="Description" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} />
          <button className="btn btn-primary w-full">Create</button>
        </form>
        <div className="card md:col-span-2">
          <table className="table">
            <thead><tr><th>Name</th><th>Description</th><th></th></tr></thead>
            <tbody>
              {list.map(d => (
                <tr key={d._id}><td>{d.name}</td><td>{d.description}</td>
                  <td className="text-right"><button className="text-red-600" onClick={() => del(d._id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
