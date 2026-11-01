import { InsuranceType, ClaimStatus } from '../types';

export function getProductLabel(type: InsuranceType): string {
  switch (type) {
    case 'health':
      return 'Health Insurance';
    case 'motor':
      return 'Motor Insurance';
    case 'life':
      return 'Life Insurance';
    case 'travel':
      return 'Travel Insurance';
    default:
      return 'Insurance';
  }
}

export function getProductColorClasses(type: InsuranceType): {
  bgLight: string;
  badgeBg: string;
  badgeText: string;
  border: string;
  textAccent: string;
  dotColor: string;
} {
  switch (type) {
    case 'health':
      return {
        bgLight: 'bg-teal-50/70',
        badgeBg: 'bg-teal-50',
        badgeText: 'text-teal-700',
        border: 'border-teal-200/80',
        textAccent: 'text-teal-600',
        dotColor: 'bg-teal-500',
      };
    case 'motor':
      return {
        bgLight: 'bg-blue-50/70',
        badgeBg: 'bg-blue-50',
        badgeText: 'text-blue-700',
        border: 'border-blue-200/80',
        textAccent: 'text-blue-600',
        dotColor: 'bg-blue-500',
      };
    case 'life':
      return {
        bgLight: 'bg-purple-50/70',
        badgeBg: 'bg-purple-50',
        badgeText: 'text-purple-700',
        border: 'border-purple-200/80',
        textAccent: 'text-purple-600',
        dotColor: 'bg-purple-500',
      };
    case 'travel':
      return {
        bgLight: 'bg-emerald-50/70',
        badgeBg: 'bg-emerald-50',
        badgeText: 'text-emerald-700',
        border: 'border-emerald-200/80',
        textAccent: 'text-emerald-600',
        dotColor: 'bg-emerald-500',
      };
  }
}

export function getClaimStatusBadge(status: ClaimStatus): {
  label: string;
  bg: string;
  text: string;
  dot: string;
} {
  switch (status) {
    case 'submitted':
      return { label: 'Submitted', bg: 'bg-sky-50 border-sky-200', text: 'text-sky-700', dot: 'bg-sky-500' };
    case 'under_review':
      return { label: 'Under Review', bg: 'bg-amber-50 border-amber-200', text: 'text-amber-800', dot: 'bg-amber-500' };
    case 'documents_required':
      return { label: 'Vouchers Needed', bg: 'bg-rose-50 border-rose-200', text: 'text-rose-700', dot: 'bg-rose-500' };
    case 'approved':
      return { label: 'Approved', bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-800', dot: 'bg-emerald-500' };
    case 'settled':
      return { label: 'Settled', bg: 'bg-teal-50 border-teal-200', text: 'text-teal-800', dot: 'bg-teal-500' };
    default:
      return { label: status, bg: 'bg-slate-100 border-slate-200', text: 'text-slate-700', dot: 'bg-slate-500' };
  }
}
