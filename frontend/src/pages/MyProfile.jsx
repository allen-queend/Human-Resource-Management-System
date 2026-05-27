import { useAuth } from '../context/AuthContext';

export default function MyProfile() {
  const { user } = useAuth();
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>
      <div className="card max-w-md">
        <div className="mb-2"><span className="text-slate-500">Name: </span><b>{user?.name}</b></div>
        <div className="mb-2"><span className="text-slate-500">Email: </span><b>{user?.email}</b></div>
        <div className="mb-2"><span className="text-slate-500">Role: </span><b>{user?.role}</b></div>
      </div>
    </div>
  );
}
