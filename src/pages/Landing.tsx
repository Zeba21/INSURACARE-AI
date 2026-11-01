import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/common/Button';
import {
  PhoneCall,
  Search,
  FileCheck,
  Headphones,
  ArrowRight,
  HeartPulse,
  Car,
  Umbrella,
  Plane,
  Sparkles,
  ShieldCheck,
  Mic,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  const handleCta = () => {
    if (isAuthenticated) {
      navigate('/home');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative pt-8 sm:pt-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Voice-First Multilingual Insurance Customer Care</span>
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-dark tracking-tight leading-[1.15]">
            Call your insurance policy, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-500 to-amber-600">
              speak naturally, get instant answers.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            No complex phone menus or waiting on hold. Speak directly with an intelligent customer-care assistant grounded in verified policy clauses.
          </p>

          {/* CTA actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Button
              variant="primary"
              size="lg"
              onClick={handleCta}
              className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <span>Access Your Policies</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/assistant/health')}
              className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold rounded-xl bg-white border border-slate-200 hover:border-teal-300 text-navy-dark shadow-xs"
            >
              <PhoneCall className="w-4 h-4 mr-2 text-teal-600" />
              <span>Call Customer Care</span>
            </Button>
          </div>

          {/* Metric highlights */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            <div className="bg-white/90 backdrop-blur-xs border border-slate-200 rounded-xl p-3.5 shadow-xs">
              <span className="text-2xl font-bold text-navy-dark font-mono">100%</span>
              <span className="block text-[11px] text-slate-500 font-medium mt-0.5">Policy Grounded</span>
            </div>
            <div className="bg-white/90 backdrop-blur-xs border border-slate-200 rounded-xl p-3.5 shadow-xs">
              <span className="text-2xl font-bold text-teal-600 font-mono">0s</span>
              <span className="block text-[11px] text-slate-500 font-medium mt-0.5">Hold Time</span>
            </div>
            <div className="bg-white/90 backdrop-blur-xs border border-slate-200 rounded-xl p-3.5 shadow-xs">
              <span className="text-2xl font-bold text-navy-dark font-mono">3</span>
              <span className="block text-[11px] text-slate-500 font-medium mt-0.5">Languages Supported</span>
            </div>
            <div className="bg-white/90 backdrop-blur-xs border border-slate-200 rounded-xl p-3.5 shadow-xs">
              <span className="text-2xl font-bold text-emerald-600 font-mono">24/7</span>
              <span className="block text-[11px] text-slate-500 font-medium mt-0.5">Always Available</span>
            </div>
          </div>
        </div>

        {/* Live Assistant Visual Card Mockup */}
        <div className="mt-12 bg-gradient-to-br from-[#0B192C] via-[#0F2038] to-[#152A47] rounded-2xl p-6 sm:p-8 text-white shadow-xl border border-[#152A47] max-w-4xl mx-auto overflow-hidden relative">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-4 max-w-md text-center sm:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-medium border border-teal-500/30">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
                <span>AI Customer Care Calling</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight text-white">
                "Does my health policy cover cataract surgery?"
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                InsuraCare AI listens to your question, retrieves the verified clause from your policy terms, and speaks back clear answers instantly.
              </p>
              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-md bg-white/10 text-slate-200 border border-white/10 font-mono">
                  Clause 4.3 • Page 8
                </span>
                <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Verified Clause Match
                </span>
              </div>
            </div>

            {/* Glowing animated call button stage */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-teal-500/20 animate-ping" />
                <div className="absolute inset-2 rounded-full bg-amber-500/20 animate-pulse" />
                <button
                  type="button"
                  onClick={() => navigate('/assistant/health')}
                  className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
                >
                  <PhoneCall className="w-9 h-9" />
                </button>
              </div>
              <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
                Start Call Demo
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Grounded Customer-Care Workflow */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-dark tracking-tight">
            How It Works
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
            A conversational calling experience engineered for accuracy and clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:border-teal-300 transition-all">
            <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center mb-4">
              <PhoneCall className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-navy-dark mb-1.5">
              Speak Naturally
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Call in and describe your medical or vehicle concern in English, हिन्दी, or ಕನ್ನಡ without complex jargon.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:border-teal-300 transition-all">
            <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center mb-4">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-navy-dark mb-1.5">
              Instant Policy Retrieval
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your inquiry is verified against dedicated policy clauses, sub-limits, and waiting periods in real time.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:border-teal-300 transition-all">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-4">
              <FileCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-navy-dark mb-1.5">
              Transparent Attribution
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every voice answer references the exact policy clause, page number, and condition terms.
            </p>
          </div>
        </div>
      </section>

      {/* Insurance Products Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-dark tracking-tight">
            Specialized Insurance Customer Care
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
            Dedicated customer support across all four primary policy lines.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Health */}
          <Link
            to="/assistant/health"
            className="group bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-xs hover:shadow-md hover:border-teal-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 font-mono">Health Insurance</span>
              <h3 className="text-base font-bold text-navy-dark group-hover:text-teal-600 transition-colors mt-0.5">
                Health Secure Plus
              </h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                In-patient hospitalization, waiting periods, room rent caps, cashless network pre-authorization.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-600">
              <span>Call Health Care</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Motor */}
          <Link
            to="/assistant/motor"
            className="group bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
                <Car className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 font-mono">Motor Insurance</span>
              <h3 className="text-base font-bold text-navy-dark group-hover:text-blue-600 transition-colors mt-0.5">
                Motor Protect Comprehensive
              </h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Own damage, Zero Depreciation, No Claim Bonus (NCB), IDV assessment, cashless network garages.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
              <span>Call Motor Care</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Life */}
          <Link
            to="/assistant/life"
            className="group bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 text-purple-600 flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
                <Umbrella className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 font-mono">Life Insurance</span>
              <h3 className="text-base font-bold text-navy-dark group-hover:text-purple-600 transition-colors mt-0.5">
                Life Secure Term Plan
              </h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Term coverage, nominee updates, terminal illness rider payout, grace periods, free-look terms.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-purple-600">
              <span>Call Life Care</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Travel */}
          <Link
            to="/assistant/travel"
            className="group bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform">
                <Plane className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 font-mono">Travel Insurance</span>
              <h3 className="text-base font-bold text-navy-dark group-hover:text-emerald-600 transition-colors mt-0.5">
                Global Travel Protect
              </h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Emergency overseas hospitalisation, trip cancellation, baggage delay PIR compensation, lost passport.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-600">
              <span>Call Travel Care</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* Human Escalation Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#0B192C] via-[#0F2038] to-[#152A47] rounded-2xl p-6 sm:p-10 text-white shadow-lg border border-[#152A47] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-teal-500/20 border border-teal-500/40 text-teal-300 flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg sm:text-xl font-bold font-serif text-white">
                Seamless Specialist Transfer
              </h3>
              <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
                Whenever needed during your call, transfer directly to a human customer care specialist. Your question history and verified policy clauses transfer instantly.
              </p>
            </div>
          </div>

          <Button
            variant="secondary"
            size="md"
            onClick={handleCta}
            className="shrink-0 text-xs font-semibold px-6 py-2.5 rounded-xl bg-white text-navy-dark hover:bg-slate-100 shadow-sm"
          >
            Start Call Experience
          </Button>
        </div>
      </section>
    </div>
  );
};
