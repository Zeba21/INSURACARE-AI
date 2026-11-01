import React from 'react';
import { BookOpen, ShieldCheck, ArrowRight, UserCheck, Headphones, Check } from 'lucide-react';
import { Button } from '../common/Button';
import { InsuranceType } from '../../types';
import { getProductLabel, getProductColorClasses } from '../../utils/formatters';

interface SourceClausePanelProps {
  product: InsuranceType;
  sourceTitle?: string;
  sourceClause?: string;
  sourcePage?: number;
  clauseNumber?: string;
  section?: string;
  confidence?: number;
  fallbackLanguage?: boolean;
  onTransferHuman?: () => void;
  onStartClaim?: () => void;
  onVerifyIdentity?: () => void;
  isVerified?: boolean;
}

export const SourceClausePanel: React.FC<SourceClausePanelProps> = ({
  product,
  sourceTitle,
  sourceClause,
  sourcePage,
  clauseNumber,
  section,
  confidence,
  fallbackLanguage,
  onTransferHuman,
  onStartClaim,
  onVerifyIdentity,
  isVerified = false,
}) => {
  const color = getProductColorClasses(product);

  return (
    <aside className="w-full bg-surface border border-border-subtle rounded-2xl p-5 shadow-card space-y-5">
      {/* Policy Context Header */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span
            className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${color.badgeBg} ${color.badgeText} ${color.border}`}
          >
            {getProductLabel(product)}
          </span>
          {isVerified ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              Verified ID
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
              Private Data Locked
            </span>
          )}
        </div>
        <h3 className="text-base font-bold text-navy-dark font-serif">
          Grounded Policy Citation
        </h3>
        <p className="text-xs text-text-muted mt-0.5">
          Answers are strictly retrieved from official policy terms.
        </p>
      </div>

      {/* Verified Policy Clause Content */}
      <div className="border border-border-subtle rounded-xl p-4 bg-surface-subtle/50 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-teal-dark font-bold">
            <BookOpen className="w-3.5 h-3.5 text-teal-primary" />
            <span className="uppercase tracking-wider text-[11px]">Cited Source</span>
          </div>
          {confidence !== undefined && (
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              {Math.round(confidence * 100)}% Match
            </span>
          )}
        </div>

        {sourceClause ? (
          <div className="space-y-2">
            <div>
              <h4 className="text-xs font-bold text-navy-dark">
                {sourceTitle}
              </h4>
              <div className="flex flex-wrap gap-1.5 mt-1 text-[10px] text-text-muted font-mono">
                {clauseNumber && (
                  <span className="bg-surface px-1.5 py-0.5 rounded border border-border-subtle font-semibold text-text-secondary">
                    Clause {clauseNumber}
                  </span>
                )}
                {sourcePage !== undefined && sourcePage > 0 && (
                  <span className="bg-surface px-1.5 py-0.5 rounded border border-border-subtle text-text-secondary">
                    Page {sourcePage}
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs leading-relaxed text-text-secondary bg-surface p-3 rounded-lg border border-border-subtle font-serif italic text-justify">
              "{sourceClause}"
            </p>

            {fallbackLanguage && (
              <p className="text-[10px] text-amber-800 bg-amber-50 p-2 rounded border border-amber-200">
                Shown in English as verified translation is in beta.
              </p>
            )}
          </div>
        ) : (
          <p className="text-xs text-text-muted italic py-2">
            Ask any coverage question to see the exact policy clause cited from the contract.
          </p>
        )}
      </div>

      {/* Compact Action Buttons */}
      <div className="space-y-2 pt-1">
        {!isVerified && onVerifyIdentity && (
          <button
            type="button"
            onClick={onVerifyIdentity}
            className="w-full py-2 px-3 text-xs font-semibold rounded-xl bg-amber-light text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors flex items-center justify-between"
          >
            <span className="flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-amber-700" />
              <span>Verify Policy # & DOB</span>
            </span>
            <ArrowRight className="w-3 h-3 text-amber-700" />
          </button>
        )}

        {onStartClaim && (
          <button
            type="button"
            onClick={onStartClaim}
            className="w-full py-2 px-3 text-xs font-semibold rounded-xl bg-surface border border-border-subtle text-navy-dark hover:bg-surface-subtle transition-colors flex items-center justify-between"
          >
            <span>Start Guided Claim</span>
            <ArrowRight className="w-3 h-3 text-text-muted" />
          </button>
        )}

        {onTransferHuman && (
          <button
            type="button"
            onClick={onTransferHuman}
            className="w-full py-2.5 px-3 text-xs font-bold rounded-xl bg-navy-gradient text-white hover:opacity-95 transition-opacity flex items-center justify-center gap-2 shadow-card"
          >
            <Headphones className="w-3.5 h-3.5 text-teal-300" />
            <span>Transfer to Human Care</span>
          </button>
        )}
      </div>
    </aside>
  );
};
