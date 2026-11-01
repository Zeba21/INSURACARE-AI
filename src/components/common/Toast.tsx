import React from 'react';
import { Mail, MessageSquare, X } from 'lucide-react';

interface ToastProps {
  isVisible: boolean;
  onClose: () => void;
  title: string;
  code: string;
  channel: 'email' | 'sms';
}

export const Toast: React.FC<ToastProps> = ({
  isVisible,
  onClose,
  title,
  code,
  channel,
}) => {
  if (!isVisible) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className="fixed top-5 right-5 z-50 max-w-sm w-full bg-surface border-2 border-amber-accent/80 rounded-xl shadow-lg p-4 transition-all animate-bounce-short"
    >
      <div className="flex items-start gap-3">
        <div className="p-2 bg-amber-light text-amber-800 rounded-lg shrink-0">
          {channel === 'email' ? (
            <Mail className="w-5 h-5" />
          ) : (
            <MessageSquare className="w-5 h-5" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-800 bg-amber-100/70 px-2 py-0.5 rounded">
              {title}
            </span>
            <button
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary p-0.5 rounded"
              aria-label="Dismiss toast"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-1 text-sm text-text-primary font-medium">
            Your verification code is:
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono tracking-widest text-teal-dark bg-teal-50 px-2.5 py-1 rounded border border-teal-200">
              {code}
            </span>
            <span className="text-xs text-text-secondary">
              (Sent by {channel === 'email' ? 'Email' : 'SMS'})
            </span>
          </div>
          <p className="mt-2 text-xs text-text-secondary">
            Valid for 2 minutes. Click or paste into the boxes below.
          </p>
        </div>
      </div>
    </div>
  );
};
