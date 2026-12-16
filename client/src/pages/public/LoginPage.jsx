import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GraduationCap, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export function LoginPage() {
  const [role, setRole] = useState('student');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { loginStudent, loginAdmin } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!identifier.trim() || password.length < 4) {
      setError('Please enter your credentials.');
      return;
    }

    setLoading(true);
    try {
      if (role === 'student') {
        await loginStudent({ identifier: identifier.trim(), password });
        addToast('Signed in to Student Portal', 'success');
        navigate('/student/dashboard');
      } else {
        await loginAdmin({ identifier: identifier.trim(), password });
        addToast('Signed in to Admin Console', 'success');
        navigate('/admin/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-[var(--bg-card)] text-[var(--text-main)] rounded-3xl border border-[var(--border-color)] shadow-lg p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold">Portal Sign In</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">Select your role to continue</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={() => { setRole('student'); setError(''); }}
            className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
              role === 'student' ? 'border-[var(--accent-primary)] bg-[var(--bg-elevated)]' : 'border-[var(--border-color)] hover:border-[var(--text-secondary)]'
            }`}
          >
            <GraduationCap className={`w-5 h-5 mb-1.5 ${role === 'student' ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'}`} />
            <p className="text-sm font-bold">Student</p>
            <p className="text-xs text-[var(--text-secondary)]">Report & claim items</p>
          </button>

          <button
            type="button"
            onClick={() => { setRole('admin'); setError(''); }}
            className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
              role === 'admin' ? 'border-[var(--accent-primary)] bg-[var(--bg-elevated)]' : 'border-[var(--border-color)] hover:border-[var(--text-secondary)]'
            }`}
          >
            <ShieldCheck className={`w-5 h-5 mb-1.5 ${role === 'admin' ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'}`} />
            <p className="text-sm font-bold">Admin</p>
            <p className="text-xs text-[var(--text-secondary)]">Verify & manage</p>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
              {role === 'student' ? 'Register Number or Email' : 'Admin Email or ID'}
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={role === 'student' ? 'e.g. 720724110026' : 'admin@campuslf.com'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-secondary)] text-[var(--text-main)] placeholder:text-[var(--text-secondary)] border border-[var(--border-color)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/30 focus:border-[var(--accent-primary)]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-secondary)] text-[var(--text-main)] placeholder:text-[var(--text-secondary)] border border-[var(--border-color)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/30 focus:border-[var(--accent-primary)]"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
          >
            {loading ? 'Signing in...' : `Sign In as ${role === 'student' ? 'Student' : 'Admin'}`}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {role === 'student' && (
          <p className="text-center text-xs text-slate-500 mt-6">
            New student?{' '}
            <Link to="/register" className="font-semibold text-blue-700 hover:underline">
              Create an account
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
