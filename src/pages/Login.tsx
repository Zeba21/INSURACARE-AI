import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toast } from '../components/common/Toast';
import { sendOtp } from '../services/auth';
import { isValidEmail, isValidIndianMobile } from '../utils/validation';
import { Shield, Mail, Smartphone, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';

export const Login: React.FC = () => {
  const navigate = useNavigate();

  const [tab, setTab] = useState<'email' | 'sms'>('email');
  const [email, setEmail] = useState('aarav.sharma@example.com');
  const [mobile, setMobile] = useState('9876543210');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [toastVisible, setToastVisible] = useState(false);
  const [demoCode, setDemoCode] = useState('');

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const contactValue = tab === 'email' ? email.trim() : mobile.trim();

    if (tab === 'email' && !isValidEmail(contactValue)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (tab === 'sms' && !isValidIndianMobile(contactValue)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await sendOtp(contactValue, tab, 'customer');
      setDemoCode(res.otp);
      setToastVisible(true);

      setTimeout(() => {
        navigate('/verify', {
          state: {
            contact: contactValue,
            type: tab,
            role: 'customer',
            demoCode: res.otp,
            expiresAt: res.expiresAt,
          },
        });
      }, 1000);
    } catch {
      setError('Could not generate verification code.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      {/* Demo Code Toast */}
      <Toast
        isVisible={toastVisible}
        onClose={() => setToastVisible(false)}
        title="Demo Verification Code"
        code={demoCode}
        channel={tab}
      />

      <div className="max-w-md w-full bg-surface border border-border-subtle rounded-3xl shadow-card-hover p-8 sm:p-10 space-y-6">
        {/* Branding */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-navy-gradient text-white mx-auto flex items-center justify-center shadow-card">
            <Shield className="w-6 h-6 text-teal-300" />
          </div>
          <h1 className="text-2xl font-bold font-serif text-navy-dark">
            Sign In to InsuraCare AI
          </h1>
          <p className="text-xs text-text-muted">
            Access your insurance portfolio and customer-care calling service.
          </p>
        </div>

        {/* Quick Demo Customer Persona Selector */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted block text-center">
            Select Demo Customer Account
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                setEmail('aarav.sharma@example.com');
                setMobile('9876543210');
              }}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                email === 'aarav.sharma@example.com'
                  ? 'border-teal-primary bg-teal-50/70 shadow-xs'
                  : 'border-border-subtle hover:bg-surface-subtle'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-navy-dark text-xs">Aarav Sharma</span>
                {email === 'aarav.sharma@example.com' && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-primary" />
                )}
              </div>
              <span className="text-[10px] text-teal-dark font-medium block mt-0.5">
                Health & Motor
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setEmail('priya.nair@example.com');
                setMobile('9823456781');
              }}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                email === 'priya.nair@example.com'
                  ? 'border-teal-primary bg-teal-50/70 shadow-xs'
                  : 'border-border-subtle hover:bg-surface-subtle'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-navy-dark text-xs">Priya Nair</span>
                {email === 'priya.nair@example.com' && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-primary" />
                )}
              </div>
              <span className="text-[10px] text-teal-dark font-medium block mt-0.5">
                Life & Travel
              </span>
            </button>
          </div>
        </div>

        {/* Channel Tab (Email vs Mobile SMS) */}
        <div className="flex border-b border-border-subtle text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setTab('email');
              setError(null);
            }}
            className={`flex-1 py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-all ${
              tab === 'email'
                ? 'border-teal-primary text-teal-dark font-bold'
                : 'border-transparent text-text-muted hover:text-navy-dark'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('sms');
              setError(null);
            }}
            className={`flex-1 py-2.5 flex items-center justify-center gap-1.5 border-b-2 transition-all ${
              tab === 'sms'
                ? 'border-teal-primary text-teal-dark font-bold'
                : 'border-transparent text-text-muted hover:text-navy-dark'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Mobile (+91)</span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSendCode} className="space-y-4">
          {tab === 'email' ? (
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav.sharma@example.com"
                className="w-full px-4 py-2.5 text-xs sm:text-sm bg-surface-subtle border border-border-subtle rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-primary text-navy-dark font-medium"
              />
            </div>
          ) : (
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1">
                Indian Mobile Number
              </label>
              <div className="flex rounded-xl border border-border-subtle overflow-hidden focus-within:ring-2 focus-within:ring-teal-primary">
                <span className="bg-surface-subtle text-navy-dark px-3.5 py-2.5 text-xs sm:text-sm font-bold border-r border-border-subtle select-none">
                  +91
                </span>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  placeholder="9876543210"
                  className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-surface-subtle focus:outline-none font-mono text-navy-dark"
                />
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-navy-gradient text-white rounded-xl font-bold text-xs hover:opacity-95 transition-opacity shadow-card flex items-center justify-center gap-2"
          >
            <span>{isLoading ? 'Sending Code...' : 'Send Verification Code'}</span>
            <ArrowRight className="w-4 h-4 text-teal-300" />
          </button>
        </form>

        <p className="text-[11px] text-text-muted text-center">
          Demonstration prototype. Simulated OTP is universal: <strong className="font-mono text-navy-dark">123456</strong>
        </p>
      </div>
    </div>
  );
};
