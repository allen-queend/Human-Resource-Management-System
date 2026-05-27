import api from '../services/api';

const download = async (path, name) => {
  const res = await api.get(path, { responseType: 'blob' });
  const url = URL.createObjectURL(res.data);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  URL.revokeObjectURL(url);
};

const items = [
  { label: 'Employees Report', path: '/reports/employees.pdf', file: 'employees.pdf' },
  { label: 'Attendance Report', path: '/reports/attendance.pdf', file: 'attendance.pdf' },
  { label: 'Payroll Report', path: '/reports/payroll.pdf', file: 'payroll.pdf' },
  { label: 'Leaves Report', path: '/reports/leaves.pdf', file: 'leaves.pdf' },
];

export default function Reports() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Reports (PDF)</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {items.map(i => (
          <div key={i.label} className="card flex items-center justify-between">
            <div className="font-semibold">{i.label}</div>
            <button className="btn btn-primary" onClick={() => download(i.path, i.file)}>Download PDF</button>
          </div>
        ))}
      </div>
    </div>
  );
}
