import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, User, ShieldCheck, Package } from 'lucide-react';
import { itemService, claimService } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { StatusBadge } from '../../components/Badge';
import { LoadingState, ErrorState } from '../../components/States';

export function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [proof, setProof] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    itemService
      .getById(id)
      .then((data) => {
        setItem(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleClaim = async (e) => {
    e.preventDefault();
    if (proof.trim().length < 10) {
      addToast('Please provide at least 10 characters of ownership proof.', 'error');
      return;
    }
    setSubmitting(true);
    await claimService.create({
      itemId: item.id,
      itemTitle: item.title,
      claimantName: user.name,
      claimantReg: user.regNo,
      department: user.department,
      proofDescription: proof.trim(),
    });
    setSubmitting(false);
    setProof('');
    addToast('Claim submitted! Admin will review your verification details.', 'success');
    navigate('/student/my-claims');
  };

  if (loading) return <LoadingState />;
  if (error || !item) return <ErrorState message={error || 'Item not found'} />;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="w-4 h-4" /> Back to items
      </button>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs grid md:grid-cols-2">
        <div className="bg-slate-100 min-h-[280px] flex items-center justify-center p-6">
          {item.image ? (
            <img src={item.image} alt={item.title} className="w-full h-full object-cover rounded-2xl" />
          ) : (
            <div className="text-center text-slate-400">
              <Package className="w-16 h-16 mx-auto stroke-[1.25]" />
              <p className="text-sm font-medium mt-2">{item.category}</p>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                {item.category}
              </span>
              <StatusBadge type={item.type} status={item.status} />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mt-2">{item.title}</h1>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">{item.description}</p>

            <div className="mt-6 space-y-2.5 text-sm text-slate-600 border-t border-slate-100 pt-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span><strong>Location:</strong> {item.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span><strong>Reported:</strong> {item.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" />
                <span><strong>Posted by:</strong> {item.postedBy} ({item.department})</span>
              </div>
            </div>
          </div>

          {item.status === 'open' ? (
            <form onSubmit={handleClaim} className="mt-6 pt-5 border-t border-slate-100 space-y-3">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                {item.type === 'lost' ? 'Report That You Found This' : 'Submit Ownership Proof to Claim'}
              </label>
              <textarea
                rows={3}
                value={proof}
                onChange={(e) => setProof(e.target.value)}
                placeholder="Describe unique marks, contents, or serial number..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                {submitting ? 'Submitting...' : item.type === 'lost' ? 'I Found This Item' : 'Submit Claim Request'}
              </button>
            </form>
          ) : (
            <div className="mt-6 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
              This item has already been reunited with its owner.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
