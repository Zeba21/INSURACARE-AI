import React from 'react';
import { Claim } from '../../types';
import { getClaimStatusBadge, getProductLabel, getProductColorClasses } from '../../utils/formatters';
import { ArrowRight, FileText, Building2, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ClaimCardProps {
  claim: Claim;
}

export const ClaimCard: React.FC<ClaimCardProps> = ({ claim }) => {
  const statusBadge = getClaimStatusBadge(claim.status);
  const color = getProductColorClasses(claim.product);

  const completedDocs = claim.documents.filter((d) => d.isAvailable).length;
  const totalDocs = claim.documents.length;

  return (
    <div className="bg-surface border border-border-subtle rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${color.badgeBg} ${color.badgeText} ${color.border}`}
          >
            {getProductLabel(claim.product)}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full border ${statusBadge.bg} ${statusBadge.text}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.dot}`} />
            {statusBadge.label}
          </span>
        </div>

        {/* Claim ID & Provider */}
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-xs font-bold text-navy-dark bg-surface-subtle px-2 py-0.5 rounded-md border border-border-subtle">
            {claim.claimNumber}
          </span>
          <span className="text-xs text-text-muted">
            Policy: {claim.policyNumber}
          </span>
        </div>

        {/* Large Claim Amount */}
        <div className="mt-4 p-4 rounded-xl bg-surface-subtle/70 border border-border-subtle/80 flex items-baseline justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider block">
              Estimated Claim
            </span>
            <span className="text-2xl sm:text-3xl font-bold font-serif text-navy-dark tracking-tight">
              {claim.estimatedAmount}
            </span>
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider block">
              Vouchers
            </span>
            <span className="text-xs font-bold text-teal-dark">
              {completedDocs} / {totalDocs} Ready
            </span>
          </div>
        </div>

        {claim.hospitalOrGarageOrVendor && (
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-navy-dark">
            <Building2 className="w-3.5 h-3.5 text-text-muted shrink-0" />
            <span className="truncate">{claim.hospitalOrGarageOrVendor}</span>
          </div>
        )}

        <p className="mt-2 text-xs text-text-secondary leading-relaxed line-clamp-2">
          {claim.description}
        </p>

        {/* Mini Stepper Line */}
        <div className="mt-4 pt-3 border-t border-border-subtle/80 grid grid-cols-4 gap-1.5 text-center">
          {[
            { label: 'Intimated', done: true },
            { label: 'Scrutiny', done: claim.status !== 'submitted' },
            { label: 'Approval', done: claim.status === 'approved' || claim.status === 'settled' },
            { label: 'Settled', done: claim.status === 'settled' },
          ].map((s, idx) => (
            <div key={idx} className="space-y-1">
              <div
                className={`h-1.5 rounded-full ${
                  s.done ? 'bg-teal-primary' : 'bg-slate-200'
                }`}
              />
              <span className={`text-[10px] font-semibold block ${s.done ? 'text-navy-dark' : 'text-text-muted'}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Action link */}
      <div className="mt-5 pt-3 border-t border-border-subtle flex items-center justify-between text-xs font-bold">
        <Link
          to={`/claims/${claim.id}`}
          className="text-teal-primary hover:text-teal-dark flex items-center gap-1 transition-colors"
        >
          <span>View Progress & Checklist</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <span className="text-[11px] text-text-muted font-normal">
          Updated {claim.lastUpdatedDate}
        </span>
      </div>
    </div>
  );
};
