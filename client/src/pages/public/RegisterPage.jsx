import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { DEPARTMENTS } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    regNo: '',
    email: '',
    department: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const { registerStudent } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.regNo.trim()) e.regNo = 'Register number is required';
    if (!form.email.includes('@')) e.email = 'Valid campus email is required';
    if (!form.department) e.department = 'Select your department';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;
    setLoading(true);
    try {
      await registerStudent({
        name: form.name.trim(),
        regNo: form.regNo.trim(),
        email: form.email.trim(),
        department: form.department,
        password: form.password,
      });
      addToast('Registration successful! Welcome to Campus L&F 2.0', 'success');
      navigate('/student/dashboard');
    } catch (err) {
      setApiError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const field = (key, label, type = 'text', placeholder = '') => (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-secondary)] text-[var(--text-main)] placeholder:text-[var(--text-secondary)] border border-[var(--border-color)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/30 focus:border-[var(--accent-primary)]"
      />
      {errors[key] && <p className="text-xs text-red-500 mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-[var(--bg-card)] text-[var(--text-main)] rounded-3xl border border-[var(--border-color)] shadow-lg p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Student Registration</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">Create your verified university portal account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            {field('name', 'Full Name', 'text', 'Dhinesh Kumar')}
            {field('regNo', 'Register No.', 'text', '720724110026')}
          </div>
          {field('email', 'Campus Email', 'email', 'student@campus.edu')}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">Department</label>
            <select
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-color)] text-sm bg-[var(--bg-secondary)] text-[var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/30 focus:border-[var(--accent-primary)]"
            >
              <option value="">Select Department</option>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.department && <p className="text-xs text-red-600 mt-1">{errors.department}</p>}
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {field('password', 'Password', 'password', 'Min 6 characters')}
            {field('confirmPassword', 'Confirm Password', 'password', 'Repeat password')}
          </div>
          {apiError && (
            <p role="alert" className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {apiError}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold rounded-xl text-sm transition-colors"
          >
            {loading ? 'Creating Account...' : 'Create Student Account'}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 mt-6">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-blue-700 hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
