import React, { useState } from 'react';
import { Policy } from '../../types';
import { getProductColorClasses, getProductLabel } from '../../utils/formatters';
import {
  ShieldCheck,
  Lock,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface PolicyCardProps {
  policy: Policy;
  isVerified?: boolean;
  onUnlockClick?: () => void;
}

export const PolicyCard: React.FC<PolicyCardProps> = ({
  policy,
  isVerified = false,
  onUnlockClick,
}) => {
  const [showConditions, setShowConditions] = useState(false);
  const color = getProductColorClasses(policy.product);

  return (
    <div className="bg-surface border border-border-subtle rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between">
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${color.badgeBg} ${color.badgeText} ${color.border}`}
            >
              {getProductLabel(policy.product)}
            </span>
            <span className="text-xs font-mono font-medium text-text-muted">
              {policy.policyNumber}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Active
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold font-serif text-navy-dark leading-snug">
          {policy.title}
        </h3>

        {/* Big Coverage Amount */}
        <div className="mt-4 p-4 rounded-xl bg-surface-subtle/70 border border-border-subtle/80 flex items-baseline justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider block">
              Sum Insured / IDV
            </span>
            <span className="text-2xl sm:text-3xl font-bold font-serif text-navy-dark tracking-tight">
              {policy.sumInsured}
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider block">
              Annual Premium
            </span>
            <span className="text-base font-bold text-teal-dark">
              {policy.premiumAmount}
            </span>
          </div>
        </div>

        {/* Coverage Progress Bar (100% Available) */}
        <div className="mt-3 space-y-1">
          <div className="flex justify-between text-[11px] text-text-muted">
            <span>Coverage Available</span>
            <span className="font-bold text-teal-primary">100% Intact</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-teal-primary rounded-full w-full" />
          </div>
        </div>

        {/* Compact Benefits Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5 text-xs">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface border border-border-subtle text-navy-dark font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-primary" /> Cashless Network
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface border border-border-subtle text-navy-dark font-medium">
            <Calendar className="w-3.5 h-3.5 text-teal-primary" /> Valid to {policy.expiryDate}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface border border-border-subtle text-navy-dark font-medium">
            Due {policy.premiumDueDate}
          </span>
        </div>

        {/* Sensitive Protected Data */}
        <div className="mt-4 p-3 rounded-xl bg-surface-subtle border border-border-subtle text-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-bold text-navy-dark text-[11px] uppercase tracking-wider">
              Protected Identity Attributes
            </span>
            {isVerified ? (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <ShieldCheck className="w-3 h-3 text-emerald-600" /> Unlocked
              </span>
            ) : (
              <button
                type="button"
                onClick={onUnlockClick}
                className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 hover:bg-amber-100 transition-colors"
              >
                <Lock className="w-2.5 h-2.5 text-amber-700" /> Verify to unlock
              </button>
            )}
          </div>

          <div className="text-xs text-text-secondary space-y-1 pt-1">
            <div className="flex justify-between">
              <span>Nominee:</span>
              <span className="font-semibold text-navy-dark">
                {policy.nominee || 'Protected (Verification Required)'}
              </span>
            </div>
            {policy.bankAccountMasked && (
              <div className="flex justify-between">
                <span>Bank Mandate:</span>
                <span className="font-mono text-navy-dark">
                  {policy.bankAccountMasked}
                </span>
              </div>
            )}
            {policy.ncb && (
              <div className="flex justify-between">
                <span>No-Claim Bonus (NCB):</span>
                <span className="font-semibold text-teal-dark">{policy.ncb}</span>
              </div>
            )}
          </div>
        </div>

        {/* Expandable Exclusions & Conditions Accordion */}
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setShowConditions(!showConditions)}
            className="w-full flex items-center justify-between text-xs font-semibold text-text-muted hover:text-navy-dark transition-colors py-1"
          >
            <span>View Exclusions & Terms</span>
            {showConditions ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {showConditions && (
            <div className="mt-2 p-3 bg-surface border border-border-subtle rounded-xl text-xs text-text-secondary space-y-1.5 animate-in fade-in">
              <p className="font-semibold text-navy-dark">Policy Conditions & Exclusions:</p>
              <ul className="list-disc pl-4 space-y-0.5 text-[11px] leading-relaxed">
                <li>Pre-existing conditions subject to a 24-month waiting period.</li>
                <li>Single private room entitlement (max 1% sum insured per day).</li>
                <li>Emergency hospitalisation notice required within 24 hours.</li>
                <li>Cosmetic and non-allopathic treatments without 24hr admission are excluded.</li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Card Action Link to Assistant */}
      <div className="mt-5 pt-3 border-t border-border-subtle flex items-center justify-between">
        <Link
          to={`/assistant/${policy.product}`}
          className="text-xs font-bold text-teal-primary hover:text-teal-dark flex items-center gap-1 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-teal-primary" />
          <span>Ask Policy AI Assistant</span>
          <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
        </Link>
        <span className="text-[11px] text-text-muted font-medium">
          Clause Lookup Ready
        </span>
      </div>
    </div>
  );
};
