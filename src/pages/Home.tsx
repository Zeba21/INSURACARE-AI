import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Policy, Claim } from '../types';
import { getCustomerPolicies } from '../services/policy';
import { getClaims } from '../services/claims';
import { SecondVerificationModal } from '../components/policy/SecondVerificationModal';
import {
  PhoneCall,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  HeartPulse,
  Car,
  Umbrella,
  Plane,
  Clock,
  Calendar,
  CreditCard,
  Building2,
  Lock,
} from 'lucide-react';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { customer, secondVerification } = useAuthStore();

  const [policies, setPolicies] = useState<Policy[]>([]);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);

  const customerId = customer?.id || 'CUST-1001';

  const loadData = async () => {
    setLoading(true);
    const [pList, cList] = await Promise.all([
      getCustomerPolicies(customerId),
      getClaims(customerId),
    ]);
    setPolicies(pList);
    setClaims(cList);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [customerId, secondVerification.isVerified]);

  // Derive metrics dynamically for the logged-in customer
  const activePoliciesCount = policies.filter((p) => p.status === 'active').length;
  const activeClaimsList = claims.filter(
    (c) => c.status === 'under_review' || c.status === 'documents_required'
  );
  const activeClaim = activeClaimsList[0] || claims[0];

  // Dynamic next premium
  const nextPolicyDue = policies[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-16">
      {/* Second Verification Modal */}
      <SecondVerificationModal
        isOpen={verifyModalOpen}
        onClose={() => setVerifyModalOpen(false)}
        onSuccess={() => loadData()}
      />

      {/* 1. Welcome Section */}
      <section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {secondVerification.isVerified ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                Identity Verified
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setVerifyModalOpen(true)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 hover:bg-amber-100 transition-colors"
              >
                <Lock className="w-2.5 h-2.5 text-amber-700" />
                <span>Verify ID to Unlock Details</span>
              </button>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-dark tracking-tight">
            Good afternoon, {customer?.name?.split(' ')[0] || 'Aarav'}
          </h1>
          <p className="text-xs text-text-secondary mt-0.5">
            {customer?.city || 'Bengaluru, Karnataka'} • Policyholder Portal
          </p>
        </div>

        {/* Date Indicator */}
        <div className="flex items-center gap-2 bg-surface border border-border-subtle px-3.5 py-1.5 rounded-xl text-xs text-text-secondary shadow-card">
          <Calendar className="w-3.5 h-3.5 text-teal-primary" />
          <span>{new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </section>

      {/* 2. Policy Summary Cards (Prominent Numbers) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Active Coverage */}
        <div className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span className="font-semibold uppercase tracking-wider text-[11px]">Active Coverage</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold font-serif text-navy-dark tracking-tight">
              {customerId === 'CUST-1002' ? '₹55,00,000' : '₹16,50,000'}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-text-secondary pt-3 border-t border-border-subtle/80">
            <span>{activePoliciesCount} Active Policies</span>
            <Link to="/policies" className="text-teal-primary font-semibold hover:underline flex items-center gap-0.5">
              <span>View</span> <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Next Premium Due */}
        <div className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span className="font-semibold uppercase tracking-wider text-[11px]">Next Premium Due</span>
            <CreditCard className="w-4 h-4 text-text-muted" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold font-serif text-navy-dark tracking-tight">
              {nextPolicyDue ? nextPolicyDue.expiryDate : '31 Dec 2026'}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-text-secondary pt-3 border-t border-border-subtle/80">
            <span>{nextPolicyDue ? nextPolicyDue.premiumAmount : '₹12,500 / year'}</span>
            <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded text-[10px]">
              Active
            </span>
          </div>
        </div>

        {/* Active Claims In Progress */}
        <div className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span className="font-semibold uppercase tracking-wider text-[11px]">Claims In Progress</span>
            <span className="w-2 h-2 rounded-full bg-amber-accent animate-ping" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold font-serif text-navy-dark tracking-tight">
              {activeClaim ? activeClaim.estimatedAmount : '₹0'}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-text-secondary pt-3 border-t border-border-subtle/80">
            <span className="truncate max-w-[170px]">
              {activeClaim ? activeClaim.hospitalOrGarageOrVendor || 'Review in progress' : 'No active claims'}
            </span>
            <Link to="/claims" className="text-teal-primary font-semibold hover:underline flex items-center gap-0.5">
              <span>Track</span> <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. AI Customer-Care Calling Highlight (SECTION 9 COMPLIANT) */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B192C] via-[#0F2038] to-[#152A47] text-white p-6 sm:p-10 shadow-card-hover border border-[#152A47]">
        {/* Ambient Glow */}
        <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-teal-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left Text & Voice Call Prompts */}
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold border border-teal-500/30">
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              <span>Voice Customer Care Calling</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight leading-tight text-white">
              Need Help With Your Insurance?
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Speak directly with our AI-powered insurance customer-care assistant for policy information and claim guidance.
            </p>

            {/* Quick-Dial Inquiry Options */}
            <div className="pt-2 flex flex-wrap gap-2 justify-center md:justify-start">
              {[
                { text: 'Call about hospitalisation', type: 'health' },
                { text: 'Call about claim status', type: 'health' },
                { text: 'Call about vehicle repair', type: 'motor' },
                { text: 'Call about waiting periods', type: 'health' },
              ].map((query, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => navigate(`/assistant/${query.type}`)}
                  className="text-xs px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white border border-white/15 transition-all text-left flex items-center gap-1.5"
                >
                  <PhoneCall className="w-3 h-3 text-teal-400" />
                  <span>{query.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right Calling Hub Button */}
          <div className="flex flex-col items-center gap-3 shrink-0">
            <div className="relative flex items-center justify-center">
              {/* Pulsing Waves */}
              <span className="absolute w-28 h-28 rounded-full bg-teal-500/30 animate-ping pointer-events-none" style={{ animationDuration: '2.5s' }} />
              <span className="absolute w-24 h-24 rounded-full bg-amber-500/20 animate-pulse pointer-events-none" />

              <button
                type="button"
                onClick={() => navigate('/assistant/health')}
                aria-label="Call Customer Care"
                className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-400"
              >
                <PhoneCall className="w-9 h-9 text-white" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate('/assistant/health')}
              className="text-xs font-bold text-teal-300 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <span>Call Customer Care</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Insurance Overview (Four Visually Distinct Options) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold font-serif text-navy-dark tracking-tight">
              Insurance Portfolio
            </h2>
            <p className="text-xs text-text-secondary mt-0.5">
              Select an insurance domain to speak with its specialized customer-care desk.
            </p>
          </div>
          <Link
            to="/policies"
            className="text-xs font-semibold text-teal-primary hover:text-teal-dark flex items-center gap-1"
          >
            <span>View All Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Health */}
          <Link
            to="/assistant/health"
            className="group bg-surface hover:bg-teal-50/40 border border-teal-200/80 rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform border border-teal-200">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-base text-navy-dark group-hover:text-teal-primary transition-colors">
                  Health
                </h3>
                <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                  Active
                </span>
              </div>
              <p className="text-xl font-bold font-serif text-navy-dark mt-2">
                ₹10,00,000
              </p>
              <p className="text-xs text-text-secondary mt-1 line-clamp-1">
                Health Secure Plus
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-border-subtle/80 flex items-center justify-between text-xs font-bold text-teal-primary">
              <span className="flex items-center gap-1">
                <PhoneCall className="w-3 h-3" /> Call Health Care
              </span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Motor */}
          <Link
            to="/assistant/motor"
            className="group bg-surface hover:bg-blue-50/40 border border-blue-200/80 rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform border border-blue-200">
                <Car className="w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-base text-navy-dark group-hover:text-blue-600 transition-colors">
                  Motor
                </h3>
                <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                  Active
                </span>
              </div>
              <p className="text-xl font-bold font-serif text-navy-dark mt-2">
                ₹6,50,000 IDV
              </p>
              <p className="text-xs text-text-secondary mt-1 line-clamp-1">
                Hyundai i20 Comprehensive Cover
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-border-subtle/80 flex items-center justify-between text-xs font-bold text-blue-600">
              <span className="flex items-center gap-1">
                <PhoneCall className="w-3 h-3" /> Call Motor Care
              </span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Life */}
          <Link
            to="/assistant/life"
            className="group bg-surface hover:bg-purple-50/40 border border-purple-200/80 rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform border border-purple-200">
                <Umbrella className="w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-base text-navy-dark group-hover:text-purple-600 transition-colors">
                  Life
                </h3>
                <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
                  {customerId === 'CUST-1002' ? 'Active' : 'Available'}
                </span>
              </div>
              <p className="text-xl font-bold font-serif text-navy-dark mt-2">
                ₹50,00,000
              </p>
              <p className="text-xs text-text-secondary mt-1 line-clamp-1">
                Life Secure Term Plan
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-border-subtle/80 flex items-center justify-between text-xs font-bold text-purple-600">
              <span className="flex items-center gap-1">
                <PhoneCall className="w-3 h-3" /> Call Life Care
              </span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Travel */}
          <Link
            to="/assistant/travel"
            className="group bg-surface hover:bg-emerald-50/40 border border-emerald-200/80 rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform border border-emerald-200">
                <Plane className="w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-base text-navy-dark group-hover:text-emerald-600 transition-colors">
                  Travel
                </h3>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  {customerId === 'CUST-1002' ? 'Active' : 'Available'}
                </span>
              </div>
              <p className="text-xl font-bold font-serif text-navy-dark mt-2">
                ₹5,00,000
              </p>
              <p className="text-xs text-text-secondary mt-1 line-clamp-1">
                Global Travel Protect
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-border-subtle/80 flex items-center justify-between text-xs font-bold text-emerald-600">
              <span className="flex items-center gap-1">
                <PhoneCall className="w-3 h-3" /> Call Travel Care
              </span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* 5. Claim Overview (Clean Progress Stepper) */}
      {activeClaim && (
        <section className="bg-surface border border-border-subtle rounded-2xl p-6 shadow-card space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-teal-dark bg-teal-light px-2.5 py-0.5 rounded-md border border-teal-border capitalize">
                  {activeClaim.product} Claim
                </span>
                <span className="text-xs font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 capitalize">
                  {activeClaim.status.replace('_', ' ')}
                </span>
              </div>
              <h3 className="text-base font-bold font-serif text-navy-dark mt-1 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-text-muted" />
                <span>{activeClaim.hospitalOrGarageOrVendor || activeClaim.description}</span>
              </h3>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs text-text-muted block">Claim Amount</span>
              <span className="text-xl font-bold font-serif text-navy-dark">
                {activeClaim.estimatedAmount}
              </span>
            </div>
          </div>

          {/* Clean Horizontal Progress Stepper */}
          <div className="pt-2">
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              {[
                { title: 'Submitted', done: true, current: false },
                { title: 'Documents Verified', done: true, current: activeClaim.status === 'under_review' },
                { title: 'Under Review', done: activeClaim.status === 'under_review' || activeClaim.status === 'approved' || activeClaim.status === 'settled', current: activeClaim.status === 'under_review' },
                { title: 'Settlement', done: activeClaim.status === 'settled', current: false },
              ].map((step, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      step.done
                        ? step.current
                          ? 'bg-amber-accent'
                          : 'bg-teal-primary'
                        : 'bg-slate-200'
                    }`}
                  />
                  <span
                    className={`block text-[11px] font-semibold ${
                      step.current
                        ? 'text-amber-dark'
                        : step.done
                        ? 'text-navy-dark'
                        : 'text-text-muted'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between text-xs text-text-secondary border-t border-border-subtle/80">
            <span>Submitted on {activeClaim.submissionDate}</span>
            <Link
              to={`/claims/${activeClaim.id}`}
              className="text-teal-primary font-semibold hover:underline flex items-center gap-1"
            >
              <span>View Claim Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};
