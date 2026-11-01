import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Claim, Policy } from '../types';
import { getClaimById, toggleClaimDocument } from '../services/claims';
import { getPolicyByNumber } from '../services/policy';
import { getProductLabel, getProductColorClasses } from '../utils/formatters';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Building2,
  Calendar,
  FileText,
  AlertCircle,
  Clock,
  PhoneCall,
  Shield,
  CreditCard,
  FileCheck,
} from 'lucide-react';

export const ClaimDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [claim, setClaim] = useState<Claim | null>(null);
  const [policy, setPolicy] = useState<Policy | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchClaim = async () => {
      setLoading(true);
      const res = await getClaimById(id);
      setClaim(res);
      if (res?.policyNumber) {
        const pol = await getPolicyByNumber(res.policyNumber);
        setPolicy(pol);
      }
      setLoading(false);
    };
    fetchClaim();
  }, [id]);

  const handleToggleDoc = async (docId: string) => {
    if (!claim) return;
    const updated = await toggleClaimDocument(claim.id, docId);
    if (updated) {
      setClaim({ ...updated });
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-xs text-text-muted">
        Loading claim details...
      </div>
    );
  }

  if (!claim) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
        <h2 className="text-xl font-bold font-serif text-navy-dark">Claim Not Found</h2>
        <button
          onClick={() => navigate('/claims')}
          className="px-4 py-2 text-xs font-bold bg-navy-gradient text-white rounded-xl"
        >
          Return to Claims
        </button>
      </div>
    );
  }

  // Consistent status badge styling:
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
      case 'settled':
        return {
          bg: 'bg-emerald-50 border-emerald-200 text-emerald-800',
          dot: 'bg-emerald-500',
          label: status === 'approved' ? 'Approved' : 'Settled',
        };
      case 'under_review':
        return {
          bg: 'bg-blue-50 border-blue-200 text-blue-800',
          dot: 'bg-blue-500',
          label: 'Under Review',
        };
      case 'processing':
        return {
          bg: 'bg-blue-50 border-blue-200 text-blue-800',
          dot: 'bg-blue-500',
          label: 'Processing',
        };
      case 'documents_required':
        return {
          bg: 'bg-amber-50 border-amber-200 text-amber-800',
          dot: 'bg-amber-500',
          label: 'Documents Required',
        };
      default:
        return {
          bg: 'bg-blue-50 border-blue-200 text-blue-800',
          dot: 'bg-blue-500',
          label: status.replace('_', ' '),
        };
    }
  };

  const statusBadge = getStatusColor(claim.status);
  const color = getProductColorClasses(claim.product);

  const submittedDocs = claim.documents.filter((d) => d.isAvailable);
  const pendingDocs = claim.documents.filter((d) => !d.isAvailable);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 pb-20">
      {/* Back button */}
      <button
        onClick={() => navigate('/claims')}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-text-muted hover:text-navy-dark transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Claims List</span>
      </button>

      {/* Main Claim Header Card */}
      <div className="bg-surface border border-border-subtle rounded-2xl p-6 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${color.badgeBg} ${color.badgeText} ${color.border}`}
            >
              {getProductLabel(claim.product)}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full border ${statusBadge.bg}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.dot}`} />
              {statusBadge.label}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-dark tracking-tight">
            Claim #{claim.claimNumber}
          </h1>

          <p className="text-xs text-text-secondary">
            Submitted on <span className="font-semibold text-navy-dark">{claim.submissionDate}</span> • Policy ID: <span className="font-mono font-semibold text-navy-dark">{claim.policyNumber}</span>
          </p>
        </div>

        {/* Call Customer Care Action Button */}
        <Link
          to={`/assistant/${claim.product}`}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-gradient text-white text-xs font-bold shadow-card hover:opacity-95 transition-opacity"
        >
          <PhoneCall className="w-3.5 h-3.5 text-teal-300" />
          <span>Call Customer Care for this Claim</span>
        </Link>
      </div>

      {/* Key Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-card">
          <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider block">
            Claim Amount
          </span>
          <span className="text-2xl font-bold font-serif text-navy-dark mt-1 block">
            {claim.estimatedAmount}
          </span>
          <span className="text-[11px] text-text-muted">
            {claim.approvedAmount && claim.status === 'approved'
              ? `Approved: ${claim.approvedAmount}`
              : 'Subject to terms & conditions'}
          </span>
        </div>

        <div className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-card">
          <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider block">
            Provider / Facility
          </span>
          <span className="text-base font-bold text-teal-dark mt-1 block truncate">
            {claim.hospitalOrGarageOrVendor || 'Authorized Network Partner'}
          </span>
          <span className="text-[11px] text-text-muted">Direct cashless network partner</span>
        </div>

        <div className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-card">
          <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider block">
            Voucher Documents
          </span>
          <span className="text-2xl font-bold font-serif text-navy-dark mt-1 block">
            {submittedDocs.length} of {claim.documents.length} Submitted
          </span>
          <span className="text-[11px] text-text-muted">
            {pendingDocs.length === 0 ? 'All Documents Verified' : `${pendingDocs.length} Voucher(s) Pending`}
          </span>
        </div>
      </div>

      {/* Related Policy Information Card (Requirement 6) */}
      {policy && (
        <div className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-card space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-border-subtle">
            <span className="text-xs font-bold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-teal-primary" />
              Related Policy Information
            </span>
            <Link to="/policies" className="text-xs font-bold text-teal-primary hover:underline">
              View Policy
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
            <div>
              <span className="text-[10px] text-text-muted block">Policy Plan</span>
              <span className="font-bold text-navy-dark">{policy.title}</span>
            </div>
            <div>
              <span className="text-[10px] text-text-muted block">Policy Number</span>
              <span className="font-mono font-bold text-navy-dark">{policy.policyNumber}</span>
            </div>
            <div>
              <span className="text-[10px] text-text-muted block">Sum Insured</span>
              <span className="font-bold text-navy-dark">{policy.sumInsured}</span>
            </div>
            <div>
              <span className="text-[10px] text-text-muted block">Expiry Date</span>
              <span className="font-bold text-navy-dark">{policy.expiryDate}</span>
            </div>
          </div>
        </div>
      )}

      {/* Clinical / Incident Description */}
      <div className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-card space-y-1">
        <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted">
          Incident Overview & Reason
        </h3>
        <p className="text-xs sm:text-sm text-navy-dark leading-relaxed">{claim.description}</p>
      </div>

      {/* Visual Progress Timeline (Requirement 6) */}
      <div className="bg-surface border border-border-subtle rounded-2xl p-6 shadow-card space-y-5">
        <div>
          <h2 className="text-lg font-bold font-serif text-navy-dark">
            Visual Progress Timeline
          </h2>
          <p className="text-xs text-text-muted">
            Chronological audit of claim intimation, verification, scrutiny, and settlement.
          </p>
        </div>

        <div className="relative pl-6 space-y-5 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {claim.timeline.map((item, idx) => (
            <div key={idx} className="relative flex items-start gap-4">
              <span
                className={`absolute -left-6 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  item.completed
                    ? 'bg-teal-primary border-teal-primary text-white'
                    : item.current
                    ? 'bg-amber-accent border-amber-accent text-white animate-pulse'
                    : 'bg-white border-slate-300 text-slate-400'
                }`}
              >
                {item.completed ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                )}
              </span>

              <div className="flex-1 bg-surface-subtle/70 p-3.5 rounded-xl border border-border-subtle/80 space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-xs font-bold text-navy-dark">{item.title}</h4>
                  <span className="text-[10px] font-mono text-text-muted shrink-0">
                    {item.timestamp}
                  </span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Documents Submitted & Pending Documents (Requirement 6) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Documents Submitted */}
        <div className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-card space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-border-subtle">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Documents Submitted ({submittedDocs.length})
            </h3>
          </div>
          {submittedDocs.length === 0 ? (
            <p className="text-xs text-text-muted py-2">No documents submitted yet.</p>
          ) : (
            <div className="space-y-2">
              {submittedDocs.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => handleToggleDoc(doc.id)}
                  className="p-3 bg-emerald-50/40 border border-emerald-200/80 rounded-xl cursor-pointer hover:bg-emerald-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-navy-dark">{doc.name}</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      Verified
                    </span>
                  </div>
                  <p className="text-[11px] text-text-secondary mt-1">{doc.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pending Documents */}
        <div className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-card space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-border-subtle">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              Pending Documents ({pendingDocs.length})
            </h3>
          </div>
          {pendingDocs.length === 0 ? (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-1">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 mx-auto" />
              <p className="text-xs font-bold text-emerald-800">All required documents uploaded</p>
              <p className="text-[10px] text-text-muted">No pending actions required from policyholder.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {pendingDocs.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => handleToggleDoc(doc.id)}
                  className="p-3 bg-amber-50/40 border border-amber-200/80 rounded-xl cursor-pointer hover:bg-amber-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-navy-dark">{doc.name}</span>
                    <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                      Action Required
                    </span>
                  </div>
                  <p className="text-[11px] text-text-secondary mt-1">{doc.description}</p>
                  <span className="text-[10px] text-teal-primary font-semibold block mt-1">
                    Click to mark document as uploaded
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
