import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { ShieldCheck, AlertCircle } from 'lucide-react';
import { verifySecondFactor } from '../../services/customer';
import { useAuthStore } from '../../store/authStore';

interface SecondVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const SecondVerificationModal: React.FC<SecondVerificationModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { customer, refreshVerification } = useAuthStore();

  const [policyNumber, setPolicyNumber] = useState('');
  const [dob, setDob] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer) return;

    if (!policyNumber.trim() || !dob.trim()) {
      setError('Please enter both your policy number and date of birth.');
      return;
    }

    setIsLoading(true);
    setError(null);

    const result = await verifySecondFactor(customer.id, policyNumber, dob);
    setIsLoading(false);

    if (result.success) {
      refreshVerification();
      onSuccess();
      onClose();
    } else {
      setError(result.error || 'Verification failed. Please check the values.');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Security Verification Required"
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-start gap-3 p-3 bg-teal-50 border border-teal-200 rounded-lg text-xs text-teal-900">
          <ShieldCheck className="w-5 h-5 text-teal-primary shrink-0 mt-0.5" />
          <p>
            To protect your private claim records and sensitive financial details, please confirm your policy number and date of birth.
          </p>
        </div>

        {/* Demo Helper Pill */}
        <div
          onClick={() => {
            setPolicyNumber(customer?.policyIds[0] || 'POL-HLT-2024-8841');
            setDob(customer?.dob || '1988-06-15');
          }}
          className="p-2.5 bg-amber-50 border border-amber-200 rounded-md text-xs text-amber-900 cursor-pointer hover:bg-amber-100/80 transition-colors"
          title="Click to auto-fill demo credentials"
        >
          <span className="font-semibold">Demo Hint (Click to auto-fill):</span> For logged-in customer{' '}
          <span className="font-medium">{customer?.name}</span>, use Policy:{' '}
          <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-amber-300">
            {customer?.policyIds[0] || 'POL-HLT-2024-8841'}
          </code>{' '}
          and DOB:{' '}
          <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-amber-300">
            {customer?.dob || '1988-06-15'}
          </code>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-1">
            Policy Number
          </label>
          <input
            type="text"
            required
            placeholder="e.g. POL-HLT-2024-8841"
            value={policyNumber}
            onChange={(e) => setPolicyNumber(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-subtle rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-primary uppercase font-mono"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-text-secondary mb-1">
            Date of Birth
          </label>
          <input
            type="date"
            required
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-subtle rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-primary"
          />
        </div>

        {error && (
          <div className="flex items-start gap-2 p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-border-subtle">
          <Button type="button" variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md" isLoading={isLoading}>
            Verify & Unlock
          </Button>
        </div>
      </form>
    </Modal>
  );
};
