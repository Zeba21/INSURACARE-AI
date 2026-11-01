import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { Policy, InsuranceType } from '../types';
import { getCustomerPolicies } from '../services/policy';
import { PolicyCard } from '../components/policy/PolicyCard';
import { SecondVerificationModal } from '../components/policy/SecondVerificationModal';
import { ShieldCheck, Lock, PhoneCall, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Policies: React.FC = () => {
  const navigate = useNavigate();
  const { customer, secondVerification } = useAuthStore();
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);

  const customerId = customer?.id || 'CUST-1001';

  const loadPolicies = async () => {
    setLoading(true);
    const list = await getCustomerPolicies(customerId);
    setPolicies(list);
    setLoading(false);
  };

  useEffect(() => {
    loadPolicies();
  }, [customerId, secondVerification.isVerified]);

  const filteredPolicies = policies.filter((policy) => {
    if (selectedCategory !== 'all' && policy.product !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 pb-20">
      <SecondVerificationModal
        isOpen={verifyModalOpen}
        onClose={() => setVerifyModalOpen(false)}
        onSuccess={() => loadPolicies()}
      />

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-surface border border-border-subtle p-6 rounded-2xl shadow-card">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-dark bg-teal-light px-2.5 py-0.5 rounded-full border border-teal-border">
            My Insurance
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-dark tracking-tight mt-1">
            Your Active Insurance Policies
          </h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Verified policy schedules, sum insured limits, premium due dates, and coverage terms.
          </p>
        </div>

        {/* Verification Status Pill */}
        <div className="flex items-center gap-2">
          {secondVerification.isVerified ? (
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-xl text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Identity Verified (Full Records)</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setVerifyModalOpen(true)}
              className="inline-flex items-center gap-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-amber-700" />
              <span>Verify Policy # & DOB to Unlock Bank/Nominee</span>
            </button>
          )}

          <button
            onClick={() => navigate('/assistant/health')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-navy-gradient text-white rounded-xl font-bold text-xs hover:opacity-95 shadow-card"
          >
            <PhoneCall className="w-3.5 h-3.5 text-teal-300" />
            <span>Call Care</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills (Requirement 7: All, Health, Motor, Life, Travel) */}
      <div className="bg-surface border border-border-subtle rounded-2xl p-3 sm:p-4 shadow-card flex items-center justify-between">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full text-xs">
          {[
            { id: 'all', label: 'All Policies' },
            { id: 'health', label: 'Health' },
            { id: 'motor', label: 'Motor' },
            { id: 'life', label: 'Life' },
            { id: 'travel', label: 'Travel' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl font-semibold transition-all whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-navy-dark text-white shadow-xs font-bold'
                  : 'bg-surface-subtle text-text-secondary hover:text-navy-dark'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Portfolio Grid */}
      {loading ? (
        <div className="p-12 text-center text-xs text-text-muted bg-surface rounded-2xl border border-border-subtle">
          Loading insurance policies...
        </div>
      ) : filteredPolicies.length === 0 ? (
        <div className="p-12 text-center bg-surface rounded-2xl border border-border-subtle space-y-2">
          <p className="text-sm font-bold text-navy-dark">No policies found for this category.</p>
          <p className="text-xs text-text-muted">You do not have an active policy under this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPolicies.map((policy) => (
            <PolicyCard
              key={policy.id}
              policy={policy}
              isVerified={secondVerification.isVerified}
              onUnlockClick={() => setVerifyModalOpen(true)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
