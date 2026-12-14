import { useEffect, useState } from 'react';
import { adminService } from '../../api/services';
import { useToast } from '../../context/ToastContext';
import { StatusBadge } from '../../components/Badge';
import { LoadingState } from '../../components/States';

export function ManageStudents() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const load = async () => {
    setLoading(true);
    setUsers(await adminService.getUsers());
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const toggleStatus = async (id) => {
    const updated = await adminService.toggleUserStatus(id);
    addToast(`${updated.name} is now ${updated.status}`, 'info');
    load();
  };

  if (loading) return <LoadingState />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Manage Students</h1>
        <p className="text-sm text-slate-500 mt-0.5">View registered students and manage account access</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-5">Student</th>
                <th className="py-3.5 px-5">Register No.</th>
                <th className="py-3.5 px-5">Department</th>
                <th className="py-3.5 px-5">Posts</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/60">
                  <td className="py-3.5 px-5">
                    <p className="font-semibold text-slate-900">{u.name}</p>
                    <p className="text-xs text-slate-500">{u.email}</p>
                  </td>
                  <td className="py-3.5 px-5 text-slate-600">{u.regNo}</td>
                  <td className="py-3.5 px-5 text-slate-600">{u.department}</td>
                  <td className="py-3.5 px-5 text-slate-600">{u.postsCount}</td>
                  <td className="py-3.5 px-5"><StatusBadge status={u.status} /></td>
                  <td className="py-3.5 px-5 text-right">
                    <button
                      onClick={() => toggleStatus(u.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        u.status === 'active'
                          ? 'bg-red-50 text-red-700 hover:bg-red-100'
                          : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      }`}
                    >
                      {u.status === 'active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
