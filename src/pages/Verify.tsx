import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { OtpInput } from '../components/common/OtpInput';
import { Toast } from '../components/common/Toast';
import { verifyOtp, sendOtp } from '../services/auth';
import { useAuthStore } from '../store/authStore';
import { ShieldCheck, ArrowLeft, RefreshCw, AlertCircle } from 'lucide-react';

export const Verify: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuthStore();

  const state = location.state as {
    contact?: string;
    type?: 'email' | 'sms';
    role?: any;
    demoCode?: string;
    expiresAt?: number;
  } | null;

  const contact = state?.contact || 'aarav.sharma@example.com';
  const type = state?.type || 'email';
  const role = state?.role || 'customer';

  const [otpValue, setOtpValue] = useState(state?.demoCode || '');
  const [demoToastCode, setDemoToastCode] = useState(state?.demoCode || '123456');
  const [toastVisible, setToastVisible] = useState(true);

  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [countdown, setCountdown] = useState(30);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setInterval(() => setCountdown((c) => c - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [countdown]);

  const handleVerify = async (codeToVerify?: string) => {
    const code = codeToVerify || otpValue;
    if (code.length < 6) {
      setError('Please enter all 6 digits of your verification code.');
      return;
    }

    setIsVerifying(true);
    setError(null);

    const result = await verifyOtp(code);
    setIsVerifying(false);

    if (result.success && result.customer) {
      login(result.customer, result.role || 'customer');
      if (result.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/home');
      }
    } else {
      setError(result.error || "That code doesn't match.");
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    setError(null);
    setIsVerifying(true);
    try {
      const res = await sendOtp(contact, type, role);
      setDemoToastCode(res.otp);
      setToastVisible(true);
      setOtpValue(res.otp);
      setCountdown(30);
    } catch {
      setError('Could not resend code. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <Toast
        isVisible={toastVisible}
        onClose={() => setToastVisible(false)}
        title="Demo Mode"
        code={demoToastCode}
        channel={type}
      />

      <div className="max-w-md w-full bg-surface border border-border-subtle rounded-3xl shadow-card-hover p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-teal-light text-teal-dark mx-auto flex items-center justify-center border border-teal-border">
            <ShieldCheck className="w-6 h-6 text-teal-primary" />
          </div>
          <h1 className="text-2xl font-bold font-serif text-navy-dark">
            Enter Verification Code
          </h1>
          <p className="text-xs text-text-muted leading-relaxed">
            Enter the 6-digit code sent to <span className="font-semibold text-navy-dark font-mono">{contact}</span>.
          </p>
        </div>

        {/* 6 Digit Input */}
        <div className="py-2">
          <OtpInput
            value={otpValue}
            onChange={(val) => {
              setOtpValue(val);
              setError(null);
              if (val.length === 6) {
                handleVerify(val);
              }
            }}
            hasError={!!error}
          />
        </div>

        {error && (
          <div className="flex items-start gap-2 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="button"
          disabled={otpValue.length !== 6 || isVerifying}
          onClick={() => handleVerify()}
          className="w-full py-3 bg-navy-gradient text-white rounded-xl font-bold text-xs hover:opacity-95 disabled:opacity-40 transition-opacity shadow-card"
        >
          {isVerifying ? 'Verifying...' : 'Verify & Continue'}
        </button>

        {/* Cooldown & Change Contact */}
        <div className="space-y-3 pt-2 text-center text-xs">
          <div>
            {countdown > 0 ? (
              <span className="text-text-muted">
                Resend code in <strong className="text-teal-primary font-mono">{countdown}s</strong>
              </span>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                className="font-bold text-teal-primary hover:text-teal-dark inline-flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Resend verification code</span>
              </button>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-text-muted hover:text-navy-dark inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Change email or number</span>
            </button>
          </div>
        </div>

        {/* Quick Demo Paste helper */}
        <div className="pt-3 border-t border-border-subtle text-center">
          <button
            type="button"
            onClick={() => {
              setOtpValue(demoToastCode);
              handleVerify(demoToastCode);
            }}
            className="text-[11px] text-teal-primary hover:underline font-mono"
          >
            [Demo auto-fill: Use code {demoToastCode}]
          </button>
        </div>
      </div>
    </div>
  );
};
