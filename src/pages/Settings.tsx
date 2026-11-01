import React, { useState } from 'react';
import { useSettingsStore } from '../store/settingsStore';
import { useAuthStore } from '../store/authStore';
import { SupportedLanguage } from '../types';
import { useNavigate } from 'react-router-dom';
import {
  Globe,
  LogOut,
  CheckCircle2,
  User,
  ShieldCheck,
  Mail,
  Smartphone,
  MapPin,
  Bell,
  Lock,
  Eye,
  Sliders,
  FileCheck,
} from 'lucide-react';

export const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useSettingsStore();
  const { customer, logout } = useAuthStore();

  // Notification Preferences
  const [notifications, setNotifications] = useState({
    smsAlerts: true,
    whatsappUpdates: true,
    emailSummaries: true,
  });

  // Privacy Settings
  const [privacy, setPrivacy] = useState({
    maskSensitiveData: true,
    twoFactorClaims: true,
  });

  // Accessibility Preferences
  const [accessibility, setAccessibility] = useState({
    highContrast: false,
    largeText: false,
    speechFeedback: true,
  });

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-dark tracking-tight">
          Account Settings & Preferences
        </h1>
        <p className="text-xs text-text-muted mt-0.5">
          Manage your personal policyholder details, contact options, language, and privacy settings.
        </p>
      </div>

      <div className="space-y-6">
        {/* 1. Personal Information Card */}
        {customer && (
          <div className="bg-surface border border-border-subtle rounded-2xl p-6 shadow-card space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-border-subtle">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-navy-surface text-teal-300 font-bold text-lg flex items-center justify-center font-serif shadow-card">
                  {customer.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold font-serif text-navy-dark">
                      {customer.name}
                    </h2>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      Verified Policyholder
                    </span>
                  </div>
                  <span className="text-xs text-text-muted font-mono">Customer ID: {customer.id}</span>
                </div>
              </div>

              <span className="text-xs font-semibold text-teal-primary bg-teal-light px-3 py-1 rounded-full border border-teal-border">
                {customer.policyIds.length} Active Policies
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-surface-subtle rounded-xl space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-text-muted flex items-center gap-1">
                  <Mail className="w-3 h-3" /> Registered Email
                </span>
                <p className="font-semibold text-navy-dark truncate">{customer.email}</p>
              </div>

              <div className="p-3 bg-surface-subtle rounded-xl space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-text-muted flex items-center gap-1">
                  <Smartphone className="w-3 h-3" /> Mobile Number
                </span>
                <p className="font-semibold text-navy-dark font-mono">{customer.phone}</p>
              </div>

              <div className="p-3 bg-surface-subtle rounded-xl space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-text-muted flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Registered City
                </span>
                <p className="font-semibold text-navy-dark">{customer.city}</p>
              </div>
            </div>
          </div>
        )}

        {/* 2. Preferred Language Card */}
        <div className="bg-surface border border-border-subtle rounded-2xl p-6 shadow-card space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-teal-light text-teal-dark flex items-center justify-center border border-teal-border">
              <Globe className="w-4 h-4 text-teal-primary" />
            </div>
            <div>
              <h2 className="text-base font-bold font-serif text-navy-dark">
                Preferred Language
              </h2>
              <p className="text-xs text-text-muted">
                Choose the language for AI voice conversations and policy explanations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { code: 'en', title: 'English', desc: 'Indian English Voice' },
              { code: 'hi', title: 'हिन्दी (Hindi)', desc: 'Hindi Voice & Policy Grounding' },
              { code: 'kn', title: 'ಕನ್ನಡ (Kannada)', desc: 'Kannada Voice Support' },
            ].map((lang) => (
              <div
                key={lang.code}
                onClick={() => setLanguage(lang.code as SupportedLanguage)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  language === lang.code
                    ? 'bg-teal-50/60 border-teal-primary ring-1 ring-teal-primary shadow-xs'
                    : 'bg-surface border-border-subtle hover:bg-surface-subtle'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs sm:text-sm text-navy-dark">{lang.title}</span>
                  {language === lang.code && (
                    <CheckCircle2 className="w-4 h-4 text-teal-primary" />
                  )}
                </div>
                <p className="text-[11px] text-text-muted mt-1">{lang.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Notification Preferences */}
        <div className="bg-surface border border-border-subtle rounded-2xl p-6 shadow-card space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center border border-blue-200">
              <Bell className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h2 className="text-base font-bold font-serif text-navy-dark">
                Notification Preferences
              </h2>
              <p className="text-xs text-text-muted">
                Control how you receive claim status updates and policy renewal notices.
              </p>
            </div>
          </div>

          <div className="divide-y divide-border-subtle text-xs">
            <div className="py-3 flex items-center justify-between">
              <div>
                <p className="font-semibold text-navy-dark">SMS Claim Alerts</p>
                <p className="text-[11px] text-text-muted">Instant SMS when your hospital or garage claim updates</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.smsAlerts}
                onChange={(e) => setNotifications({ ...notifications, smsAlerts: e.target.checked })}
                className="w-4 h-4 text-teal-primary rounded accent-teal-600 cursor-pointer"
              />
            </div>

            <div className="py-3 flex items-center justify-between">
              <div>
                <p className="font-semibold text-navy-dark">WhatsApp Claim Updates</p>
                <p className="text-[11px] text-text-muted">Receive digital settlement letters and voucher requests on WhatsApp</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.whatsappUpdates}
                onChange={(e) => setNotifications({ ...notifications, whatsappUpdates: e.target.checked })}
                className="w-4 h-4 text-teal-primary rounded accent-teal-600 cursor-pointer"
              />
            </div>

            <div className="py-3 flex items-center justify-between">
              <div>
                <p className="font-semibold text-navy-dark">Monthly Policy Summaries (Email)</p>
                <p className="text-[11px] text-text-muted">Monthly statements detailing coverage and upcoming premiums</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.emailSummaries}
                onChange={(e) => setNotifications({ ...notifications, emailSummaries: e.target.checked })}
                className="w-4 h-4 text-teal-primary rounded accent-teal-600 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* 4. Privacy & Security Settings */}
        <div className="bg-surface border border-border-subtle rounded-2xl p-6 shadow-card space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center border border-purple-200">
              <Lock className="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <h2 className="text-base font-bold font-serif text-navy-dark">
                Privacy & Data Security
              </h2>
              <p className="text-xs text-text-muted">
                Protect sensitive details like nominee names and bank account numbers.
              </p>
            </div>
          </div>

          <div className="divide-y divide-border-subtle text-xs">
            <div className="py-3 flex items-center justify-between">
              <div>
                <p className="font-semibold text-navy-dark">Mask Private Policy Data</p>
                <p className="text-[11px] text-text-muted">Require date of birth verification to unmask bank details and nominees</p>
              </div>
              <input
                type="checkbox"
                checked={privacy.maskSensitiveData}
                onChange={(e) => setPrivacy({ ...privacy, maskSensitiveData: e.target.checked })}
                className="w-4 h-4 text-teal-primary rounded accent-teal-600 cursor-pointer"
              />
            </div>

            <div className="py-3 flex items-center justify-between">
              <div>
                <p className="font-semibold text-navy-dark">Two-Factor Authentication for Claims</p>
                <p className="text-[11px] text-text-muted">Require OTP confirmation before submitting new claim requests</p>
              </div>
              <input
                type="checkbox"
                checked={privacy.twoFactorClaims}
                onChange={(e) => setPrivacy({ ...privacy, twoFactorClaims: e.target.checked })}
                className="w-4 h-4 text-teal-primary rounded accent-teal-600 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* 5. Accessibility Preferences */}
        <div className="bg-surface border border-border-subtle rounded-2xl p-6 shadow-card space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center border border-emerald-200">
              <Eye className="w-4 h-4 text-emerald-700" />
            </div>
            <div>
              <h2 className="text-base font-bold font-serif text-navy-dark">
                Accessibility Preferences
              </h2>
              <p className="text-xs text-text-muted">
                Display and audio settings for an inclusive customer experience.
              </p>
            </div>
          </div>

          <div className="divide-y divide-border-subtle text-xs">
            <div className="py-3 flex items-center justify-between">
              <div>
                <p className="font-semibold text-navy-dark">Spoken AI Voice Feedback</p>
                <p className="text-[11px] text-text-muted">Hear policy answers read aloud during customer care calls</p>
              </div>
              <input
                type="checkbox"
                checked={accessibility.speechFeedback}
                onChange={(e) => setAccessibility({ ...accessibility, speechFeedback: e.target.checked })}
                className="w-4 h-4 text-teal-primary rounded accent-teal-600 cursor-pointer"
              />
            </div>

            <div className="py-3 flex items-center justify-between">
              <div>
                <p className="font-semibold text-navy-dark">High Contrast Mode</p>
                <p className="text-[11px] text-text-muted">Enhance border contrast and text clarity</p>
              </div>
              <input
                type="checkbox"
                checked={accessibility.highContrast}
                onChange={(e) => setAccessibility({ ...accessibility, highContrast: e.target.checked })}
                className="w-4 h-4 text-teal-primary rounded accent-teal-600 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* 6. Account Actions & Logout */}
        <div className="bg-surface border border-border-subtle rounded-2xl p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold font-serif text-navy-dark">
              Sign out from InsuraCare AI
            </h2>
            <p className="text-xs text-text-muted">
              Safely end your session and lock access to personal insurance records.
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="px-5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};
