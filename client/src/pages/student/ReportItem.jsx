import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload } from 'lucide-react';
import { INITIAL_CATEGORIES, INITIAL_LOCATIONS } from '../../data/mockData';
import { itemService } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export function ReportItem({ type = 'lost' }) {
  const isLost = type === 'lost';
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    category: INITIAL_CATEGORIES[0].name,
    location: INITIAL_LOCATIONS[0].name,
    customLocation: '',
    description: '',
    verificationHint: '',
    image: null,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Item name is required';
    if (form.location === '__custom__' && !form.customLocation.trim()) {
      e.customLocation = 'Please enter the custom location';
    }
    if (form.description.trim().length < 10) e.description = 'Please provide at least 10 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((prev) => ({ ...prev, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const finalLocation =
      form.location === '__custom__' ? form.customLocation.trim() : form.location;
    await itemService.create({
      ...form,
      location: finalLocation,
      type,
      postedBy: user.name,
      postedByReg: user.regNo,
      department: user.department,
    });
    setSubmitting(false);
    addToast(`${isLost ? 'Lost' : 'Found'} item reported successfully!`, 'success');
    navigate('/student/my-reports');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <span
          className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border ${
            isLost
              ? 'bg-amber-50 text-amber-700 border-amber-200'
              : 'bg-blue-50 text-blue-700 border-blue-200'
          }`}
        >
          {isLost ? 'Lost Item Report' : 'Found Item Report'}
        </span>
        <h1 className="text-2xl font-bold text-slate-900 mt-2">
          {isLost ? 'Report a Lost Item' : 'Report a Found Item'}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Provide accurate details to help {isLost ? 'finders identify your item' : 'the rightful owner claim it'}.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Item Name
          </label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Blue Milton Water Bottle"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
          />
          {errors.title && <p className="text-xs text-red-600 mt-1">{errors.title}</p>}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-blue-600"
            >
              {INITIAL_CATEGORIES.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Campus Location
            </label>
            <select
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white text-slate-900 focus:outline-none focus:border-blue-600"
            >
              {INITIAL_LOCATIONS.map((l) => (
                <option key={l.id} value={l.name}>{l.name}</option>
              ))}
              <option value="__custom__">Other (Type custom location)</option>
            </select>
            {form.location === '__custom__' && (
              <div className="mt-2">
                <input
                  type="text"
                  value={form.customLocation}
                  onChange={(e) => setForm({ ...form, customLocation: e.target.value })}
                  placeholder="Enter exact campus location..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                />
                {errors.customLocation && (
                  <p className="text-xs text-red-600 mt-1">{errors.customLocation}</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Description
          </label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Color, brand, distinguishing marks, or time..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
          />
          {errors.description && <p className="text-xs text-red-600 mt-1">{errors.description}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Item Photo (Optional)
          </label>
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-6 cursor-pointer hover:border-blue-400 transition-colors">
            {form.image ? (
              <img src={form.image} alt="Preview" className="h-32 object-contain rounded-lg" />
            ) : (
              <>
                <Upload className="w-6 h-6 text-slate-400 mb-2" />
                <span className="text-xs font-medium text-slate-600">Click to upload PNG or JPG</span>
              </>
            )}
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
          </label>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold rounded-xl text-sm transition-colors"
        >
          {submitting ? 'Submitting Report...' : `Submit ${isLost ? 'Lost' : 'Found'} Report`}
        </button>
      </form>
    </div>
  );
}
