import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const empty = {
  employee: '',
  month: '',
  basic: 0,
  overtime: 0,
  allowances: 0,
  bonus: 0,
};

export default function Payroll() {
  const { user } = useAuth();

  const isHR =
    user?.role === 'Administrator' ||
    user?.role === 'HR Manager';

  const [list, setList] = useState([]);
  const [emps, setEmps] = useState([]);
  const [form, setForm] = useState(empty);

  const load = async () =>
    setList(
      (await api.get(isHR ? '/payroll' : '/payroll/me'))
        .data
    );

  useEffect(() => {
    load();
    if (isHR)
      api.get('/employees').then((r) =>
        setEmps(r.data)
      );
  }, []);

  // =========================
  // 💰 Payroll Calculation
  // =========================
  const calculatePayroll = (f) => {
    const basic = Number(f.basic) || 0;
    const overtime = Number(f.overtime) || 0;
    const allowances = Number(f.allowances) || 0;
    const bonus = Number(f.bonus) || 0;

    const gross =
      basic + overtime + allowances + bonus;

    // Example deduction rules:
    const pension = basic * 0.05; // 5%
    const insurance = basic * 0.02; // 2%
    const other = 0; // optional future use

    const deductions = pension + insurance + other;

    const tax = gross * 0.1; // 10% tax

    const net = gross - deductions - tax;

    return {
      gross,
      deductions,
      tax,
      net,
    };
  };

  const submit = async (e) => {
    e.preventDefault();

    const calc = calculatePayroll(form);

    await api.post('/payroll', {
      ...form,
      deductions: calc.deductions,
      tax: calc.tax,
      net: calc.net,
    });

    setForm(empty);
    load();
  };

  const Field = ({ label, children }) => (
    <div className="flex flex-col">
      <label className="text-xs text-gray-600 mb-1">
        {label}
      </label>
      {children}
    </div>
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Payroll
      </h1>

      {isHR && (
        <form
          className="card mb-4 grid md:grid-cols-4 gap-3"
          onSubmit={submit}
        >
          <Field label="Employee">
            <select
              className="input"
              required
              value={form.employee}
              onChange={(e) =>
                setForm({
                  ...form,
                  employee: e.target.value,
                })
              }
            >
              <option value="">
                -- Select Employee --
              </option>
              {emps.map((e) => (
                <option key={e._id} value={e._id}>
                  {e.fullName}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Payroll Month (YYYY-MM)">
            <input
              className="input"
              required
              value={form.month}
              onChange={(e) =>
                setForm({
                  ...form,
                  month: e.target.value,
                })
              }
            />
          </Field>

          <Field label="Basic Salary">
            <input
              className="input"
              type="number"
              value={form.basic}
              onChange={(e) =>
                setForm({
                  ...form,
                  basic: +e.target.value,
                })
              }
            />
          </Field>

          <Field label="Overtime Pay">
            <input
              className="input"
              type="number"
              value={form.overtime}
              onChange={(e) =>
                setForm({
                  ...form,
                  overtime: +e.target.value,
                })
              }
            />
          </Field>

          <Field label="Allowances">
            <input
              className="input"
              type="number"
              value={form.allowances}
              onChange={(e) =>
                setForm({
                  ...form,
                  allowances: +e.target.value,
                })
              }
            />
          </Field>

          <Field label="Bonus">
            <input
              className="input"
              type="number"
              value={form.bonus}
              onChange={(e) =>
                setForm({
                  ...form,
                  bonus: +e.target.value,
                })
              }
            />
          </Field>

          {/* ❌ Removed manual deduction input (now auto calculated) */}

          <button className="md:col-span-4 btn btn-primary">
            Generate Payslip
          </button>
        </form>
      )}

      <div className="card overflow-auto">
        <table className="table">
          <thead>
            <tr>
              {isHR && <th>Employee</th>}
              <th>Month</th>
              <th>Basic</th>
              <th>Overtime</th>
              <th>Allowances</th>
              <th>Bonus</th>
              <th>Deductions</th>
              <th>Tax</th>
              <th>Net</th>
            </tr>
          </thead>

          <tbody>
            {list.map((p) => (
              <tr key={p._id}>
                {isHR && (
                  <td>{p.employee?.fullName}</td>
                )}
                <td>{p.month}</td>
                <td>{p.basic}</td>
                <td>{p.overtime}</td>
                <td>{p.allowances}</td>
                <td>{p.bonus}</td>
                <td>{p.deductions}</td>
                <td>{p.tax}</td>
                <td className="font-semibold text-indigo-600">
                  ${p.net}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}