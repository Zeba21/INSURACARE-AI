import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Claim, InsuranceType } from '../types';
import { getClaims } from '../services/claims';
import { getProductLabel, getProductColorClasses } from '../utils/formatters';
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Search,
  Filter,
  ArrowRight,
  PhoneCall,
  ChevronRight,
  Shield,
  Building2,
} from 'lucide-react';

export const Claims: React.FC = () => {
  const navigate = useNavigate();
  const { customer } = useAuthStore();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const customerId = customer?.id || 'CUST-1001';

  const loadClaims = async () => {
    setLoading(true);
    const list = await getClaims(customerId);
    setClaims(list);
    setLoading(false);
  };

  useEffect(() => {
    loadClaims();
  }, [customerId]);

  // Status badge styling adhering strictly to Requirement 6:
  // Approved / Settled: Green
  // Under Review / Processing: Blue
  // Documents Required: Amber
  // Rejected: Red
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
      case 'rejected':
        return {
          bg: 'bg-rose-50 border-rose-200 text-rose-800',
          dot: 'bg-rose-500',
          label: 'Rejected',
        };
      default:
        return {
          bg: 'bg-blue-50 border-blue-200 text-blue-800',
          dot: 'bg-blue-500',
          label: status.replace('_', ' '),
        };
    }
  };

  // Top summary card metrics
  const totalClaims = claims.length;
  const activeClaims = claims.filter(
    (c) => c.status === 'under_review' || c.status === 'documents_required' || c.status === 'submitted'
  ).length;
  const approvedClaims = claims.filter((c) => c.status === 'approved').length;
  const settledClaims = claims.filter((c) => c.status === 'settled').length;

  const filteredClaims = claims.filter((claim) => {
    if (selectedProduct !== 'all' && claim.product !== selectedProduct) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchNum = claim.claimNumber.toLowerCase().includes(q);
      const matchPol = claim.policyNumber.toLowerCase().includes(q);
      const matchDesc = claim.description.toLowerCase().includes(q);
      const matchProvider = (claim.hospitalOrGarageOrVendor || '').toLowerCase().includes(q);
      if (!matchNum && !matchPol && !matchDesc && !matchProvider) return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 pb-20">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-dark tracking-tight">
            Claims Management
          </h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Track adjudication progress, required documents, and settlement vouchers for your policies.
          </p>
        </div>

        <button
          onClick={() => navigate('/assistant/health')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-navy-gradient text-white rounded-xl font-bold text-xs hover:opacity-95 transition-opacity shadow-card"
        >
          <PhoneCall className="w-3.5 h-3.5 text-teal-300" />
          <span>Call Customer Care for Claims</span>
        </button>
      </div>

      {/* 4 Summary Cards at the Top (Requirement 6) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-border-subtle rounded-2xl p-4 sm:p-5 shadow-card">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted block">
            Total Claims
          </span>
          <span className="text-2xl sm:text-3xl font-bold font-serif text-navy-dark mt-1 block">
            {totalClaims}
          </span>
          <span className="text-[11px] text-text-secondary mt-0.5 block">Recorded for your account</span>
        </div>

        <div className="bg-surface border border-border-subtle rounded-2xl p-4 sm:p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 block">
              Active Claims
            </span>
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
          </div>
          <span className="text-2xl sm:text-3xl font-bold font-serif text-blue-700 mt-1 block">
            {activeClaims}
          </span>
          <span className="text-[11px] text-text-secondary mt-0.5 block">Under review & scrutiny</span>
        </div>

        <div className="bg-surface border border-border-subtle rounded-2xl p-4 sm:p-5 shadow-card">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
            Approved Claims
          </span>
          <span className="text-2xl sm:text-3xl font-bold font-serif text-emerald-700 mt-1 block">
            {approvedClaims}
          </span>
          <span className="text-[11px] text-text-secondary mt-0.5 block">Sanctioned for payout</span>
        </div>

        <div className="bg-surface border border-border-subtle rounded-2xl p-4 sm:p-5 shadow-card">
          <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 block">
            Settled Claims
          </span>
          <span className="text-2xl sm:text-3xl font-bold font-serif text-teal-700 mt-1 block">
            {settledClaims}
          </span>
          <span className="text-[11px] text-text-secondary mt-0.5 block">Completed & disbursed</span>
        </div>
      </div>

      {/* Filter Strip: All, Health, Motor, Life, Travel */}
      <div className="bg-surface border border-border-subtle rounded-2xl p-3 sm:p-4 shadow-card flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto text-xs pb-1 md:pb-0">
          {[
            { id: 'all', label: 'All Categories' },
            { id: 'health', label: 'Health' },
            { id: 'motor', label: 'Motor' },
            { id: 'life', label: 'Life' },
            { id: 'travel', label: 'Travel' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedProduct(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl font-semibold transition-all whitespace-nowrap ${
                selectedProduct === cat.id
                  ? 'bg-navy-dark text-white shadow-xs font-bold'
                  : 'bg-surface-subtle text-text-secondary hover:text-navy-dark'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72 text-xs">
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search claim # or hospital..."
            className="w-full pl-9 pr-3 py-2 bg-surface-subtle border border-border-subtle rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-primary text-navy-dark"
          />
        </div>
      </div>

      {/* Claims Content: Responsive Desktop Table + Mobile Compact Cards */}
      {loading ? (
        <div className="p-12 text-center text-xs text-text-muted bg-surface rounded-2xl border border-border-subtle">
          Loading claims records...
        </div>
      ) : filteredClaims.length === 0 ? (
        <div className="p-12 text-center bg-surface rounded-2xl border border-border-subtle space-y-2">
          <p className="text-sm font-bold text-navy-dark">No claims match the selected criteria.</p>
          <p className="text-xs text-text-muted">Try selecting a different category filter or search query.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Desktop Table View */}
          <div className="hidden md:block bg-surface border border-border-subtle rounded-2xl overflow-hidden shadow-card">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface-subtle border-b border-border-subtle text-[10px] font-bold uppercase tracking-wider text-text-muted">
                <tr>
                  <th className="p-4">Claim ID</th>
                  <th className="p-4">Insurance Category</th>
                  <th className="p-4">Claim Amount</th>
                  <th className="p-4">Submission Date</th>
                  <th className="p-4">Current Status</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle font-medium">
                {filteredClaims.map((claim) => {
                  const statusStyle = getStatusColor(claim.status);
                  const color = getProductColorClasses(claim.product);
                  return (
                    <tr key={claim.id} className="hover:bg-surface-subtle/50 transition-colors">
                      <td className="p-4">
                        <span className="font-mono font-bold text-navy-dark text-xs block">
                          {claim.claimNumber}
                        </span>
                        <span className="text-[10px] text-text-muted">Policy: {claim.policyNumber}</span>
                      </td>

                      <td className="p-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${color.badgeBg} ${color.badgeText} ${color.border}`}
                        >
                          {getProductLabel(claim.product)}
                        </span>
                        <span className="text-[11px] text-text-secondary block mt-0.5 truncate max-w-xs">
                          {claim.hospitalOrGarageOrVendor || claim.description}
                        </span>
                      </td>

                      <td className="p-4">
                        <span className="font-bold text-sm font-serif text-navy-dark block">
                          {claim.estimatedAmount}
                        </span>
                        {claim.approvedAmount && claim.status === 'approved' && (
                          <span className="text-[10px] text-emerald-700 font-semibold block">
                            Approved: {claim.approvedAmount}
                          </span>
                        )}
                      </td>

                      <td className="p-4 text-text-secondary">
                        {claim.submissionDate}
                      </td>

                      <td className="p-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${statusStyle.bg}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                          {statusStyle.label}
                        </span>
                      </td>

                      <td className="p-4 text-right">
                        <Link
                          to={`/claims/${claim.id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface-subtle hover:bg-teal-50 hover:text-teal-primary text-navy-dark font-bold text-xs border border-border-subtle transition-all"
                        >
                          <span>View Details</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Compact Cards View */}
          <div className="md:hidden space-y-3">
            {filteredClaims.map((claim) => {
              const statusStyle = getStatusColor(claim.status);
              const color = getProductColorClasses(claim.product);
              return (
                <div
                  key={claim.id}
                  className="bg-surface border border-border-subtle rounded-2xl p-4 shadow-card space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-navy-dark text-xs">
                      {claim.claimNumber}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusStyle.bg}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                      {statusStyle.label}
                    </span>
                  </div>

                  <div>
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${color.badgeBg} ${color.badgeText} ${color.border} mb-1`}
                    >
                      {getProductLabel(claim.product)}
                    </span>
                    <p className="text-xs font-semibold text-navy-dark line-clamp-1">
                      {claim.hospitalOrGarageOrVendor || claim.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2 border-t border-border-subtle">
                    <div>
                      <span className="text-[10px] text-text-muted block">Claim Amount</span>
                      <span className="font-bold text-sm font-serif text-navy-dark">
                        {claim.estimatedAmount}
                      </span>
                    </div>

                    <Link
                      to={`/claims/${claim.id}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-navy-dark text-white text-xs font-bold shadow-xs"
                    >
                      <span>View Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
