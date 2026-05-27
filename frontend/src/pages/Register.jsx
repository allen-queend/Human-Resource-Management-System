import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'Employee' });
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try { await register(form); nav('/dashboard'); }
    catch (e) { setErr(e.response?.data?.message || 'Register failed'); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 p-4">
      <div className="card w-full max-w-md">
        <h1 className="text-2xl font-bold mb-1">Create account</h1>
        <p className="text-slate-500 mb-6">Register a new HRMS user</p>
        {err && <div className="bg-red-50 text-red-600 px-3 py-2 rounded mb-3 text-sm">{err}</div>}
        <form onSubmit={submit} className="space-y-3">
          <input className="input" placeholder="Full Name" required
            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="input" placeholder="Email" type="email" required
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="input" placeholder="Password" type="password" required
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <select className="input" value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option>Employee</option>
            <option>HR Manager</option>
            <option>Administrator</option>
          </select>
          <button className="btn btn-primary w-full">Register</button>
        </form>
        <p className="mt-4 text-sm text-center">
          Have an account? <Link to="/login" className="text-indigo-600 font-medium">Login</Link>
        </p>
      </div>
    </div>
  );
}
