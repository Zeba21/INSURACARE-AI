import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { HandoffSession } from '../types';
import { getHandoffSessionById } from '../services/handoff';
import { getProductLabel } from '../utils/formatters';
import {
  Headphones,
  PhoneCall,
  PhoneOff,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  MessageSquare,
  FileText,
  AlertCircle,
  Volume2,
  User,
} from 'lucide-react';

export const Handoff: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();

  const [session, setSession] = useState<HandoffSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [callDuration, setCallDuration] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!sessionId) return;
    const loadSession = async () => {
      setLoading(true);
      const res = await getHandoffSessionById(sessionId);
      setSession(res);
      setLoading(false);
    };
    loadSession();

    // Simulated quick connection after 2 seconds
    const connectTimer = setTimeout(() => {
      setIsConnected(true);
    }, 2200);

    return () => clearTimeout(connectTimer);
  }, [sessionId]);

  // Call duration counter once connected
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isConnected) {
      timer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isConnected]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-xs text-text-muted">
        Connecting to care desk...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
        <h2 className="text-xl font-bold font-serif text-navy-dark">Session Not Found</h2>
        <button
          onClick={() => navigate('/home')}
          className="px-4 py-2 text-xs font-bold bg-navy-gradient text-white rounded-xl"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-16">
      {/* 1. Large Call Status Indicator & Connection Stage */}
      <div className="bg-surface border border-border-subtle rounded-3xl p-8 sm:p-10 shadow-card text-center space-y-6 relative overflow-hidden">
        {/* Subtle Ambient Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-surface-subtle/40 to-surface pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          {/* Animated Call Indicator */}
          <div className="relative flex items-center justify-center mb-4">
            {!isConnected ? (
              <>
                <span className="absolute w-28 h-28 rounded-full bg-amber-accent/20 animate-ping pointer-events-none" style={{ animationDuration: '2s' }} />
                <div className="w-20 h-20 rounded-full bg-amber-light text-amber-800 flex items-center justify-center shadow-card border-2 border-amber-300">
                  <PhoneCall className="w-9 h-9 text-amber-accent animate-bounce" />
                </div>
              </>
            ) : (
              <>
                <span className="absolute w-28 h-28 rounded-full bg-teal-primary/20 animate-pulse pointer-events-none" />
                <div className="w-20 h-20 rounded-full bg-teal-gradient text-white flex items-center justify-center shadow-glow-teal border-2 border-surface">
                  <Headphones className="w-9 h-9 text-teal-200" />
                </div>
              </>
            )}
          </div>

          <span className="font-mono text-xs font-bold uppercase tracking-wider text-text-muted">
            Session Ref: {session.id}
          </span>

          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-navy-dark mt-1">
            {!isConnected
              ? 'Connecting to Senior Care Specialist...'
              : 'Connected to Support Representative'}
          </h1>

          {/* Connected Agent Details & Live Duration */}
          {isConnected && (
            <div className="mt-4 flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-teal-light border border-teal-border text-teal-dark text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Call Active • {formatDuration(callDuration)}</span>
              </div>

              <div className="p-3 bg-surface-subtle border border-border-subtle rounded-xl max-w-sm text-center">
                <p className="text-xs font-bold text-navy-dark">Sarah Jenkins</p>
                <p className="text-[11px] text-text-muted">Senior Claims Adjudication Specialist • Apollo Desk</p>
              </div>
            </div>
          )}

          {/* End Call / Return Button */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/home')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-card transition-colors"
            >
              <PhoneOff className="w-4 h-4" />
              <span>End Call & Return Home</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Compact Handover Summary Card */}
      <div className="bg-surface border border-border-subtle rounded-2xl p-6 shadow-card space-y-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-teal-dark bg-teal-light px-2.5 py-0.5 rounded-full border border-teal-border">
            Transferred Context
          </span>
          <h2 className="text-lg font-bold font-serif text-navy-dark mt-1">
            Automated Handover Summary
          </h2>
          <p className="text-xs text-text-muted mt-0.5">
            Your representative received your complete question history and verified source clauses.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 p-3.5 bg-surface-subtle/80 rounded-xl border border-border-subtle text-xs">
          <div>
            <span className="text-[10px] uppercase font-bold text-text-muted block">Policyholder</span>
            <span className="font-bold text-navy-dark">{session.customerName}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-text-muted block">Domain</span>
            <span className="font-bold text-teal-dark">{getProductLabel(session.insuranceType)}</span>
          </div>
        </div>

        {/* Primary Inquiry */}
        <div className="text-xs space-y-1">
          <span className="font-bold uppercase tracking-wider text-text-muted text-[10px]">
            Primary Inquiry
          </span>
          <p className="p-3 bg-surface-subtle rounded-xl border border-border-subtle text-navy-dark font-medium">
            {session.issueSummary}
          </p>
        </div>

        {/* Questions Asked */}
        {session.questionsAsked.length > 0 && (
          <div className="text-xs space-y-1.5">
            <span className="font-bold uppercase tracking-wider text-text-muted text-[10px] flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5 text-teal-primary" />
              <span>Questions In Session</span>
            </span>
            <div className="space-y-1">
              {session.questionsAsked.map((q, idx) => (
                <div key={idx} className="p-2 bg-surface border border-border-subtle rounded-lg text-text-secondary text-[11px] italic">
                  "{q}"
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Referenced Clauses */}
        {session.ragSourcesUsed.length > 0 && (
          <div className="text-xs space-y-1.5">
            <span className="font-bold uppercase tracking-wider text-text-muted text-[10px] flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-teal-primary" />
              <span>Referenced Policy Terms</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {session.ragSourcesUsed.map((source, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-teal-50 border border-teal-border rounded-lg text-teal-dark font-medium text-[11px]"
                >
                  {source}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
