import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { InsuranceType, SupportedLanguage } from '../types';
import { useAuthStore } from '../store/authStore';
import { useSettingsStore } from '../store/settingsStore';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { answer } from '../services/rag';
import { MOCK_POLICIES } from '../data/policies';
import { getProductLabel } from '../utils/formatters';
import {
  Phone,
  PhoneOff,
  PhoneCall,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Shield,
  ShieldCheck,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  FileText,
  Headphones,
  Sparkles,
  Globe,
  ChevronDown,
  ChevronUp,
  User,
  ExternalLink,
  Loader2,
} from 'lucide-react';

interface CallTranscriptEntry {
  id: string;
  speaker: 'AI Assistant' | 'Customer' | 'Senior Specialist';
  text: string;
  time: string;
  sourceTitle?: string;
  clauseNumber?: string;
  section?: string;
  confidence?: number;
}

const CATEGORY_GREETINGS: Record<InsuranceType, Record<SupportedLanguage, string>> = {
  health: {
    en: 'Hello! Welcome to InsuraCare AI Health Customer Care. I am your automated policy assistant. You can speak to me about your Health Secure Plus coverage, cashless hospitalisation, room rent limits, pre-existing waiting periods, and claims. What can I help you with today?',
    hi: 'नमस्ते! इंसुराकेयर एआई हेल्थ कस्टमर केयर में आपका स्वागत है। मैं आपका स्वास्थ्य पॉलिसी सहायक हूँ। आप मुझसे अस्पताल भर्ती, कैशलेस नेटवर्क, रूम रेंट सीमा और क्लेम के बारे में पूछ सकते हैं। आज मैं आपकी क्या मदद कर सकता हूँ?',
    kn: 'ನಮಸ್ಕಾರ! ಇನ್ಶೂರಾಕೇರ್ ಎಐ ಆರೋಗ್ಯ ಗ್ರಾಹಕ ಸೇವೆಗೆ ಸ್ವಾಗತ. ನಿಮ್ಮ ಹೆಲ್ತ್ ಸೆಕ್ಯೂರ್ ಪ್ಲಸ್ ಪಾಲಿಸಿ, ನಗದು ರಹಿತ ಆಸ್ಪತ್ರೆ ಸೇವೆ ಮತ್ತು ಕ್ಲೈಮ್ ಪ್ರಕ್ರಿಯೆಗಳ ಬಗ್ಗೆ ನಾನು ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
  },
  motor: {
    en: 'Hello! Welcome to InsuraCare AI Motor Customer Care. I can assist you with your Motor Protect Comprehensive policy, Own Damage coverage, Zero Depreciation, and vehicle accident claims. What can I help you with today?',
    hi: 'नमस्ते! इंसुराकेयर एआई मोटर कस्टमर केयर में आपका स्वागत है। मैं आपकी मोटर पॉलिसी, ज़ीरो डेप्रिसिएशन और वाहन दुर्घटना क्लेम में सहायता कर सकता हूँ। आज मैं आपकी क्या सहायता करूँ?',
    kn: 'ನಮಸ್ಕಾರ! ಇನ್ಶೂರಾಕೇರ್ ಎಐ ಮೋಟಾರ್ ಗ್ರಾಹಕ ಸೇವೆಗೆ ಸ್ವಾಗತ. ನಿಮ್ಮ ವಾಹನ ವಿಮೆ, ಶೂನ್ಯ ಸವಕಳಿ ಮತ್ತು ಅಪಘಾತ ಕ್ಲೈಮ್ ಬಗ್ಗೆ ನಾನು ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
  },
  life: {
    en: 'Hello! Welcome to InsuraCare AI Life Customer Care. Inquire about your Life Secure Term Plan, nominee declarations, death benefits, or premium payment schedules. How can I help you today?',
    hi: 'नमस्ते! इंसुराकेयर एआई लाइफ कस्टमर केयर में आपका स्वागत है। मैं आपकी लाइफ इंश्योरेंस पॉलिसी, नॉमिनी और प्रीमियम भुगतान में सहायता कर सकता हूँ। आज मैं आपकी क्या मदद करूँ?',
    kn: 'ನಮಸ್ಕಾರ! ಇನ್ಶೂರಾಕೇರ್ ಎಐ ಜೀವ ವಿಮಾ ಗ್ರಾಹಕ ಸೇವೆಗೆ ಸ್ವಾಗತ. ನಿಮ್ಮ ಜೀವ ವಿಮೆ, ನಾಮಿನಿ ಮತ್ತು ಪ್ರೀಮಿಯಂ ವಿವರಗಳ ಬಗ್ಗೆ ವಿಚಾರಿಸಬಹುದು. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
  },
  travel: {
    en: 'Hello! Welcome to InsuraCare AI Travel Customer Care. I can assist you with Global Travel Protect, overseas medical expenses, flight delays, and baggage loss claims. How may I assist you today?',
    hi: 'नमस्ते! इंसुराकेयर एआई ट्रैवल कस्टमर केयर में आपका स्वागत है। मैं आपकी विदेश यात्रा बीमा, मेडिकल इमरजेंसी और फ्लाइट डिले क्लेम में मदद कर सकता हूँ। आज मैं आपकी क्या सहायता करूँ?',
    kn: 'ನಮಸ್ಕಾರ! ಇನ್ಶೂರಾಕೇರ್ ಎಐ ಪ್ರಯಾಣ ವಿಮಾ ಗ್ರಾಹಕ ಸೇವೆಗೆ ಸ್ವಾಗತ. ವಿದೇಶ ಪ್ರಯಾಣದ ವೈದ್ಯಕೀಯ ವೆಚ್ಚಗಳು ಮತ್ತು ವಿಮಾನ ವಿಳಂಬ ಕ್ಲೈಮ್ ಕುರಿತು ನಾನು ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
  },
};

const SUGGESTED_VOICE_TOPICS: Record<InsuranceType, string[]> = {
  health: [
    'Does my policy cover hospitalisation?',
    'What is the waiting period for pre-existing diseases?',
    'What are the room rent limits?',
    'How do I make a cashless claim?',
  ],
  motor: [
    'What does Own Damage cover?',
    'Is Zero Depreciation included?',
    'How does No Claim Bonus (NCB) work?',
    'How do I report an accident claim?',
  ],
  life: [
    'How do I change my nominee?',
    'What is the death benefit payout formula?',
    'What is the grace period for late payment?',
    'Can I return policy in free-look period?',
  ],
  travel: [
    'Does travel insurance cover emergency medical abroad?',
    'What is the compensation for lost baggage?',
    'What if I lose my passport overseas?',
    'What is the 6-hour flight delay allowance?',
  ],
};

type CallStage =
  | 'setup'
  | 'connecting'
  | 'connected'
  | 'listening'
  | 'processing'
  | 'speaking'
  | 'muted'
  | 'transferred'
  | 'summary';

export const Assistant: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();

  // Validate product type or fallback to health
  const product: InsuranceType =
    type === 'motor' || type === 'life' || type === 'travel' ? type : 'health';

  const { customer } = useAuthStore();
  const { language, setLanguage } = useSettingsStore();

  // Find user's policy for this product if available
  const activePolicy = MOCK_POLICIES.find(
    (p) => p.product === product && customer?.policyIds?.includes(p.id)
  ) || MOCK_POLICIES.find((p) => p.product === product);

  // Call States
  const [callStage, setCallStage] = useState<CallStage>('setup');
  const [callDuration, setCallDuration] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isSpeakerMuted, setIsSpeakerMuted] = useState<boolean>(false);
  const [isTranscriptOpen, setIsTranscriptOpen] = useState<boolean>(false);
  const [isTransferredToHuman, setIsTransferredToHuman] = useState<boolean>(false);
  const [liveCaption, setLiveCaption] = useState<string>('');
  const [activeSourceClause, setActiveSourceClause] = useState<{
    title: string;
    clauseNumber?: string;
    section?: string;
    confidence?: number;
  } | null>(null);

  // Transcript Log
  const [transcriptLogs, setTranscriptLogs] = useState<CallTranscriptEntry[]>([]);

  // Timer Ref
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const callStageRef = useRef<CallStage>(callStage);
  callStageRef.current = callStage;

  // Speech Recognition Hook
  const {
    isListening,
    transcript,
    error: speechError,
    isSupported: isSpeechRecSupported,
    startListening,
    stopListening,
    setTranscript,
  } = useSpeechRecognition({
    language,
    onResult: (spokenText) => {
      if (!spokenText.trim() || callStageRef.current !== 'listening') return;
      handleCustomerSpoke(spokenText.trim());
    },
  });

  // Speech Synthesis Hook
  const { speak, cancel: stopSpeaking, isSpeaking } = useSpeechSynthesis();

  // Format seconds to mm:ss
  const formatDuration = (sec: number): string => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Live Timer management
  useEffect(() => {
    if (callStage !== 'setup' && callStage !== 'connecting' && callStage !== 'summary') {
      timerRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [callStage]);

  // Clean-up speech on unmount
  useEffect(() => {
    return () => {
      stopListening();
      stopSpeaking();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [stopListening, stopSpeaking]);

  // Process customer's spoken question
  const handleCustomerSpoke = useCallback(
    async (spokenQuery: string) => {
      stopListening();
      setTranscript('');
      setLiveCaption(`Customer: "${spokenQuery}"`);
      setCallStage('processing');

      const currentTime = formatDuration(callDuration);

      // Add customer entry to transcript
      const customerEntry: CallTranscriptEntry = {
        id: `cust-${Date.now()}`,
        speaker: 'Customer',
        text: spokenQuery,
        time: currentTime,
      };

      setTranscriptLogs((prev) => [...prev, customerEntry]);

      try {
        // Query policy RAG engine
        const ragResult = await answer(
          product,
          spokenQuery,
          language,
          customer?.id || 'CUST-1001'
        );

        setActiveSourceClause({
          title: ragResult.sourceTitle,
          clauseNumber: ragResult.clauseNumber,
          section: ragResult.section,
          confidence: ragResult.confidence,
        });

        const aiEntry: CallTranscriptEntry = {
          id: `asst-${Date.now()}`,
          speaker: 'AI Assistant',
          text: ragResult.text,
          time: formatDuration(callDuration + 1),
          sourceTitle: ragResult.sourceTitle,
          clauseNumber: ragResult.clauseNumber,
          section: ragResult.section,
          confidence: ragResult.confidence,
        };

        setTranscriptLogs((prev) => [...prev, aiEntry]);
        setLiveCaption(ragResult.text);

        // Speak reply unless speaker is muted
        if (!isSpeakerMuted) {
          setCallStage('speaking');
          speak(ragResult.text, language, () => {
            // Once AI finishes speaking, resume listening automatically
            if (callStageRef.current !== 'summary' && !isMuted) {
              setCallStage('listening');
              setLiveCaption('');
              try {
                startListening();
              } catch {
                // ignore
              }
            }
          });
        } else {
          // If speaker muted, pause briefly then resume listening
          setTimeout(() => {
            if (callStageRef.current !== 'summary' && !isMuted) {
              setCallStage('listening');
              setLiveCaption('');
              try {
                startListening();
              } catch {
                // ignore
              }
            }
          }, 3000);
        }
      } catch {
        const errorReply =
          'I apologize, I could not verify that policy clause. Would you like me to transfer your call to our Senior Customer Care Specialist?';
        setLiveCaption(errorReply);
        setCallStage('speaking');
        speak(errorReply, language, () => {
          if (callStageRef.current !== 'summary') {
            setCallStage('listening');
            try {
              startListening();
            } catch {
              // ignore
            }
          }
        });
      }
    },
    [
      stopListening,
      setTranscript,
      callDuration,
      product,
      language,
      customer?.id,
      isSpeakerMuted,
      speak,
      isMuted,
      startListening,
    ]
  );

  // START CALL INITIATION
  const handleStartCall = () => {
    setCallStage('connecting');
    setCallDuration(0);
    setIsMuted(false);
    setIsSpeakerMuted(false);
    setIsTransferredToHuman(false);
    setTranscriptLogs([]);
    setActiveSourceClause(null);

    // Simulate connection delay (1.2s)
    setTimeout(() => {
      setCallStage('connected');

      // AI speaks greeting
      const greeting =
        CATEGORY_GREETINGS[product]?.[language] || CATEGORY_GREETINGS[product].en;

      const greetingEntry: CallTranscriptEntry = {
        id: `greeting-${Date.now()}`,
        speaker: 'AI Assistant',
        text: greeting,
        time: '00:00',
        sourceTitle: `${getProductLabel(product)} Official Customer Care Service`,
      };

      setTranscriptLogs([greetingEntry]);
      setLiveCaption(greeting);
      setCallStage('speaking');

      speak(greeting, language, () => {
        // Automatically start listening for customer's first question!
        if (callStageRef.current !== 'summary') {
          setCallStage('listening');
          setLiveCaption('');
          try {
            startListening();
          } catch {
            // ignore
          }
        }
      });
    }, 1200);
  };

  // END CALL ACTION
  const handleEndCall = () => {
    stopListening();
    stopSpeaking();
    if (timerRef.current) clearInterval(timerRef.current);
    setCallStage('summary');
  };

  // MUTE TOGGLE
  const handleToggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      if (callStage === 'muted') {
        setCallStage('listening');
        startListening();
      }
    } else {
      setIsMuted(true);
      stopListening();
      setCallStage('muted');
    }
  };

  // SPEAKER TOGGLE
  const handleToggleSpeaker = () => {
    if (isSpeakerMuted) {
      setIsSpeakerMuted(false);
    } else {
      setIsSpeakerMuted(true);
      stopSpeaking();
    }
  };

  // SIMULATE HUMAN SPECIALIST TRANSFER
  const handleTransferToHuman = () => {
    stopListening();
    stopSpeaking();
    setCallStage('processing');
    setLiveCaption('Connecting your call to Senior Customer Care Specialist...');

    const transferIntro =
      'Transferring you to Senior Customer Care Specialist Sneha Rao. All verified policy clauses and conversation context have been handed over. Please hold.';

    speak(transferIntro, language, () => {
      setTimeout(() => {
        setIsTransferredToHuman(true);
        setCallStage('transferred');

        const specialistGreeting =
          'Hello, this is Sneha Rao from InsuraCare Senior Customer Care Desk. I have your policy details and conversation notes right on my screen. How may I assist you further?';

        setLiveCaption(specialistGreeting);

        const specialistEntry: CallTranscriptEntry = {
          id: `spec-${Date.now()}`,
          speaker: 'Senior Specialist',
          text: specialistGreeting,
          time: formatDuration(callDuration + 2),
          sourceTitle: 'Human Care Desk – Priority Support',
        };

        setTranscriptLogs((prev) => [...prev, specialistEntry]);

        speak(specialistGreeting, language, () => {
          setCallStage('listening');
          startListening();
        });
      }, 1500);
    });
  };

  // =========================================================================
  // VIEW 1: PRE-CALL SETUP SCREEN
  // =========================================================================
  if (callStage === 'setup') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header Breadcrumb / Title */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
            <PhoneCall className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
            <span>Dedicated Voice Customer Care Desk</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-[#0B192C]">
            Call InsuraCare AI Customer Care
          </h1>
          <p className="text-sm text-gray-600 max-w-xl mx-auto">
            Speak directly with our AI customer-care assistant for real-time policy guidance,
            hospitalisation terms, waiting periods, and claim support.
          </p>
        </div>

        {/* Setup Configuration Card */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          {/* 1. Insurance Category Selector */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
              1. Select Insurance Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(
                [
                  { id: 'health', label: 'Health Insurance', icon: ShieldCheck, badge: 'Health Secure' },
                  { id: 'motor', label: 'Motor Insurance', icon: Shield, badge: 'Motor Protect' },
                  { id: 'life', label: 'Life Insurance', icon: User, badge: 'Life Term' },
                  { id: 'travel', label: 'Travel Insurance', icon: Globe, badge: 'Global Travel' },
                ] as const
              ).map((cat) => {
                const isSelected = product === cat.id;
                const IconComponent = cat.icon;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => navigate(`/assistant/${cat.id}`)}
                    className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'border-teal-500 bg-teal-50/50 ring-2 ring-teal-500/20 shadow-xs'
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          isSelected
                            ? 'bg-[#0B192C] text-teal-400'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                      {isSelected && (
                        <CheckCircle2 className="w-4 h-4 text-teal-600" />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#0B192C]">
                        {cat.label}
                      </div>
                      <div className="text-[11px] text-gray-500 font-medium">
                        {cat.badge}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Language Selection */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
              2. Select Preferred Spoken Language
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { code: 'en', label: 'English', sub: 'Standard Indian Accent' },
                { code: 'hi', label: 'हिन्दी (Hindi)', sub: 'उत्तर भारतीय लहजा' },
                { code: 'kn', label: 'ಕನ್ನಡ (Kannada)', sub: 'ಕರ್ನಾಟಕ ಪ್ರಾದೇಶಿಕ' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code as SupportedLanguage)}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    language === lang.code
                      ? 'border-teal-500 bg-teal-50/50 ring-2 ring-teal-500/20'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-bold text-[#0B192C]">
                    {lang.label}
                  </div>
                  <div className="text-[10px] text-gray-500">{lang.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Active Policy Context Badge */}
          {activePolicy && (
            <div className="bg-gray-50 border border-gray-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                  ✓
                </div>
                <div>
                  <div className="font-bold text-[#0B192C]">
                    Connected to Policy: {activePolicy.title} ({activePolicy.id})
                  </div>
                  <div className="text-gray-500 text-[11px]">
                    Coverage: {activePolicy.sumInsured} • Status:{' '}
                    <span className="text-emerald-700 font-bold uppercase">
                      {activePolicy.status}
                    </span>
                  </div>
                </div>
              </div>
              <span className="text-[11px] text-gray-500 bg-white px-2.5 py-1 rounded-lg border border-gray-200 self-start sm:self-center">
                Strict Clause Grounding Active
              </span>
            </div>
          )}

          {/* Sample Inquiries Preview */}
          <div className="space-y-2 pt-2 border-t border-gray-100">
            <span className="text-xs font-semibold text-gray-500">
              Sample questions you can speak during your call:
            </span>
            <div className="flex flex-wrap gap-2">
              {(SUGGESTED_VOICE_TOPICS[product] || []).map((topic, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs"
                >
                  "{topic}"
                </span>
              ))}
            </div>
          </div>

          {/* CALL BUTTON STAGE */}
          <div className="pt-6 border-t border-gray-100 flex flex-col items-center justify-center space-y-3">
            <button
              type="button"
              onClick={handleStartCall}
              className="w-full sm:w-auto px-10 py-4 rounded-full bg-[#0B192C] hover:bg-[#152A47] text-white font-bold text-base shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-full bg-teal-500 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5 fill-current" />
              </div>
              <span>Start Call with Customer Care</span>
            </button>
            <p className="text-xs text-gray-400 text-center flex items-center gap-1.5">
              <Mic className="w-3.5 h-3.5 text-gray-400" />
              Continuous two-way voice call. Uses browser microphone and audio.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: CALL SUMMARY SCREEN (AFTER CALL ENDED)
  // =========================================================================
  if (callStage === 'summary') {
    const customerQueries = transcriptLogs.filter((t) => t.speaker === 'Customer');
    const aiResponses = transcriptLogs.filter((t) => t.speaker === 'AI Assistant');

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Call Summary Header Card */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-xs">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-bold font-serif text-[#0B192C]">
              Call Summary & Resolution Notes
            </h2>
            <p className="text-xs sm:text-sm text-gray-500">
              Your customer care voice session has concluded. Here is the verified record of
              your policy assistance.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-50 border border-gray-200/80 rounded-2xl p-4 text-left">
            <div>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                Duration
              </span>
              <span className="text-base font-extrabold text-[#0B192C]">
                {formatDuration(callDuration)}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                Category
              </span>
              <span className="text-sm font-bold text-[#0B192C] capitalize">
                {product} Insurance
              </span>
            </div>
            <div>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                Language
              </span>
              <span className="text-sm font-bold text-[#0B192C] uppercase">
                {language === 'en' ? 'English' : language === 'hi' ? 'Hindi' : 'Kannada'}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                Handoff Status
              </span>
              <span
                className={`text-xs font-bold ${
                  isTransferredToHuman ? 'text-amber-700' : 'text-emerald-700'
                }`}
              >
                {isTransferredToHuman ? 'Specialist Transferred' : 'Resolved by Voice AI'}
              </span>
            </div>
          </div>

          {/* Policy Inquiries Discussed */}
          <div className="space-y-3 text-left">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Questions Addressed During Call ({customerQueries.length})
            </h3>
            {customerQueries.length > 0 ? (
              <div className="space-y-2">
                {customerQueries.map((q, idx) => (
                  <div
                    key={q.id || idx}
                    className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex items-start gap-3"
                  >
                    <span className="w-5 h-5 rounded-full bg-teal-100 text-teal-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="text-xs text-gray-800 font-medium">
                      "{q.text}"
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">
                Initial welcome session completed without inquiries.
              </p>
            )}
          </div>

          {/* Verified Clauses Cited */}
          <div className="space-y-3 text-left">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Referenced Policy Clauses
            </h3>
            <div className="space-y-2">
              {aiResponses
                .filter((r) => r.sourceTitle)
                .map((r, idx) => (
                  <div
                    key={r.id || idx}
                    className="p-3 bg-teal-50/50 border border-teal-200/80 rounded-xl space-y-1 text-xs"
                  >
                    <div className="font-bold text-[#0B192C] flex items-center justify-between">
                      <span>{r.sourceTitle}</span>
                      {r.clauseNumber && (
                        <span className="text-[10px] font-mono bg-teal-100 text-teal-800 px-2 py-0.5 rounded">
                          Clause {r.clauseNumber}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 text-[11px] leading-relaxed line-clamp-2">
                      {r.text}
                    </p>
                  </div>
                ))}
              {aiResponses.filter((r) => r.sourceTitle).length === 0 && (
                <p className="text-xs text-gray-400 italic">
                  Standard {getProductLabel(product)} master policy guidelines applied.
                </p>
              )}
            </div>
          </div>

          {/* Full Call Transcript Drawer */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden text-left">
            <button
              type="button"
              onClick={() => setIsTranscriptOpen(!isTranscriptOpen)}
              className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 flex items-center justify-between text-xs font-bold text-[#0B192C]"
            >
              <span>View Full Call Transcript ({transcriptLogs.length} entries)</span>
              {isTranscriptOpen ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            {isTranscriptOpen && (
              <div className="p-4 space-y-3 max-h-72 overflow-y-auto bg-white font-mono text-[11px]">
                {transcriptLogs.map((log) => (
                  <div key={log.id} className="border-b border-gray-100 pb-2">
                    <div className="flex items-center justify-between text-gray-400 text-[10px] mb-1">
                      <span className="font-bold text-gray-700">[{log.time}] {log.speaker}:</span>
                      {log.clauseNumber && <span>Clause {log.clauseNumber}</span>}
                    </div>
                    <p className="text-gray-800">{log.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Call Summary Action Buttons */}
          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/home')}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-[#0B192C] font-bold text-xs transition-colors"
            >
              Back to Dashboard
            </button>
            <button
              type="button"
              onClick={() => setCallStage('setup')}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0B192C] hover:bg-[#152A47] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Call Customer Care Again</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/claims')}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-teal-500 text-teal-700 hover:bg-teal-50 font-bold text-xs transition-colors"
            >
              View My Claims
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: DEDICATED PHONE-CALL INTERFACE (ACTIVE CALL SCREEN)
  // =========================================================================
  return (
    <div className="min-h-[82vh] max-w-4xl mx-auto px-3 sm:px-6 py-4 flex flex-col justify-between">
      {/* FULL-SCREEN PHONE CALLING CARD (Dark Navy Insurtech Theme) */}
      <div className="flex-1 bg-gradient-to-b from-[#0B192C] via-[#0F2038] to-[#0A1626] text-white rounded-3xl shadow-2xl border border-slate-700/60 overflow-hidden flex flex-col justify-between p-4 sm:p-8 relative">
        {/* Subtle Decorative Ambient Glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* TOP STATUS BAR */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold text-emerald-400 tracking-wide uppercase">
              {callStage === 'connecting' ? 'Connecting Call...' : 'Connected (Audio Call)'}
            </span>
            <span className="text-white/30">•</span>
            <div className="flex items-center gap-1 text-xs font-mono font-bold text-teal-300">
              <Clock className="w-3.5 h-3.5" />
              <span>{formatDuration(callDuration)}</span>
            </div>
          </div>

          {/* Active Policy & Language Pill */}
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-semibold text-teal-200">
              {getProductLabel(product)} Insurance
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-bold text-white/80 uppercase">
              {language}
            </span>
          </div>
        </div>

        {/* Real-time Source Clause Pill (when clause is cited) */}
        {activeSourceClause && (
          <div className="relative z-10 mt-3 self-center max-w-lg">
            <div className="px-3.5 py-1.5 rounded-full bg-teal-950/80 border border-teal-500/30 text-teal-200 text-xs font-medium flex items-center gap-2 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span className="truncate">
                Source: {activeSourceClause.title}
                {activeSourceClause.clauseNumber && ` (Clause ${activeSourceClause.clauseNumber})`}
              </span>
            </div>
          </div>
        )}

        {/* CENTRAL CALL STAGE: Large Assistant Visualizer & Sound Wave */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-6 sm:my-10 space-y-5 text-center">
          {/* Animated Pulsing Voice Avatar Orb */}
          <div className="relative flex items-center justify-center">
            {/* Concentric Ambient Ripples */}
            {(callStage === 'speaking' || callStage === 'listening') && (
              <>
                <span
                  className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-teal-400/10 animate-ping pointer-events-none"
                  style={{ animationDuration: '2.5s' }}
                />
                <span
                  className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-teal-400/15 animate-pulse pointer-events-none"
                  style={{ animationDuration: '1.6s' }}
                />
              </>
            )}

            {/* Central High-Tech Calling Orb */}
            <div
              className={`w-28 h-28 sm:w-36 sm:h-36 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-2xl relative border-2 ${
                callStage === 'speaking'
                  ? 'bg-gradient-to-tr from-teal-600 to-teal-400 border-teal-300 ring-8 ring-teal-500/20 scale-105'
                  : callStage === 'listening'
                  ? 'bg-gradient-to-tr from-amber-600 to-amber-400 border-amber-300 ring-8 ring-amber-500/20'
                  : callStage === 'muted'
                  ? 'bg-gradient-to-tr from-rose-700 to-rose-500 border-rose-400 ring-8 ring-rose-500/20'
                  : callStage === 'processing'
                  ? 'bg-gradient-to-tr from-indigo-700 to-blue-500 border-indigo-400 ring-8 ring-indigo-500/20'
                  : 'bg-gradient-to-tr from-slate-700 to-slate-600 border-slate-500'
              }`}
            >
              {callStage === 'speaking' ? (
                <Volume2 className="w-12 h-12 text-white animate-pulse" />
              ) : callStage === 'listening' ? (
                <Mic className="w-12 h-12 text-white animate-bounce" />
              ) : callStage === 'muted' ? (
                <MicOff className="w-12 h-12 text-white" />
              ) : callStage === 'processing' ? (
                <Loader2 className="w-12 h-12 text-white animate-spin" />
              ) : isTransferredToHuman ? (
                <Headphones className="w-12 h-12 text-white" />
              ) : (
                <Phone className="w-12 h-12 text-white" />
              )}
            </div>
          </div>

          {/* Caller Identity & Dynamic Call State Badge */}
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-white tracking-wide">
              {isTransferredToHuman
                ? 'Senior Specialist Sneha Rao'
                : 'InsuraCare AI Customer Care'}
            </h2>
            <p className="text-xs text-white/60 font-medium">
              {isTransferredToHuman
                ? 'Human Care Desk • Priority Support Lead'
                : `Automated ${getProductLabel(product)} Policy Specialist`}
            </p>

            {/* State Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md">
              {callStage === 'speaking' && (
                <span className="bg-teal-500/20 text-teal-300 border border-teal-500/40 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
                  InsuraCare AI is speaking...
                </span>
              )}
              {callStage === 'listening' && (
                <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  Listening... Speak your question now
                </span>
              )}
              {callStage === 'processing' && (
                <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Consulting policy clauses...
                </span>
              )}
              {callStage === 'muted' && (
                <span className="bg-rose-500/20 text-rose-300 border border-rose-500/40 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <MicOff className="w-3 h-3" />
                  Microphone is muted
                </span>
              )}
              {callStage === 'connected' && (
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full">
                  Call connected
                </span>
              )}
            </div>
          </div>

          {/* DYNAMIC AUDIO WAVEFORM BARS (Reacts to Voice Activity) */}
          <div className="flex items-center justify-center gap-1 sm:gap-1.5 h-12 w-full max-w-sm">
            {Array.from({ length: 24 }).map((_, i) => {
              const isMoving = callStage === 'speaking' || callStage === 'listening';
              const heights = [
                'h-2', 'h-4', 'h-7', 'h-10', 'h-8', 'h-5', 'h-11', 'h-9',
                'h-6', 'h-12', 'h-8', 'h-4', 'h-7', 'h-11', 'h-5', 'h-9',
                'h-12', 'h-7', 'h-10', 'h-6', 'h-4', 'h-8', 'h-5', 'h-2',
              ];
              return (
                <span
                  key={i}
                  className={`w-1 sm:w-1.5 rounded-full transition-all duration-200 ${
                    callStage === 'speaking'
                      ? 'bg-teal-400'
                      : callStage === 'listening'
                      ? 'bg-amber-400'
                      : 'bg-white/20'
                  } ${isMoving ? heights[i % heights.length] : 'h-2'}`}
                  style={{
                    animation: isMoving
                      ? `pulse ${0.8 + (i % 5) * 0.2}s ease-in-out infinite alternate`
                      : 'none',
                  }}
                />
              );
            })}
          </div>

          {/* REAL-TIME SPOKEN CAPTION (Synchronized live speech text) */}
          <div className="w-full max-w-xl min-h-[48px] px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center">
            {transcript ? (
              <p className="text-xs sm:text-sm font-medium text-amber-200 italic">
                "{transcript}"
              </p>
            ) : liveCaption ? (
              <p className="text-xs sm:text-sm text-teal-100 leading-relaxed line-clamp-2">
                {liveCaption}
              </p>
            ) : (
              <p className="text-xs text-white/40 italic">
                Continuous voice call active. Speak at any time or select a topic below.
              </p>
            )}
          </div>

          {/* QUICK INQUIRY TOPICS (Fallback voice simulation chips) */}
          <div className="space-y-1.5 w-full max-w-xl">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 block">
              Tap to speak a sample inquiry:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {(SUGGESTED_VOICE_TOPICS[product] || []).map((topic, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleCustomerSpoke(topic)}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-teal-500/30 text-white/80 hover:text-white border border-white/10 hover:border-teal-400/40 text-[11px] transition-all"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* IN-CALL HUMAN SPECIALIST TRANSFER BUTTON */}
          {!isTransferredToHuman && (
            <button
              type="button"
              onClick={handleTransferToHuman}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white/90 text-xs font-semibold flex items-center gap-2 transition-all"
            >
              <Headphones className="w-3.5 h-3.5 text-teal-300" />
              <span>Connect to Human Customer Care</span>
            </button>
          )}

          {/* COMPACT EXPANDABLE CALL TRANSCRIPT DRAWER */}
          <div className="w-full max-w-xl text-left">
            <button
              type="button"
              onClick={() => setIsTranscriptOpen(!isTranscriptOpen)}
              className="w-full px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] text-white/70 flex items-center justify-between transition-colors"
            >
              <span>Live Call Transcript ({transcriptLogs.length})</span>
              {isTranscriptOpen ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            {isTranscriptOpen && (
              <div className="mt-2 p-3 rounded-xl bg-black/40 border border-white/10 max-h-40 overflow-y-auto space-y-2 text-[10px] font-mono text-white/80">
                {transcriptLogs.map((log) => (
                  <div key={log.id} className="leading-relaxed">
                    <span className="text-teal-300 font-bold">[{log.time}] {log.speaker}: </span>
                    <span>{log.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM CALL CONTROLS (3 Prominent Circular Controls) */}
        <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-center gap-6 sm:gap-10">
          {/* 1. Mute / Unmute Button */}
          <div className="flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleMute}
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all ${
                isMuted
                  ? 'bg-rose-600 text-white shadow-lg ring-4 ring-rose-500/30'
                  : 'bg-white/15 hover:bg-white/25 text-white'
              }`}
              title={isMuted ? 'Unmute microphone' : 'Mute microphone'}
              aria-label="Toggle Mute"
            >
              {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </button>
            <span className="text-[11px] text-white/70 font-medium">
              {isMuted ? 'Unmute' : 'Mute'}
            </span>
          </div>

          {/* 2. Speaker Button (Audio Simulation Toggle) */}
          <div className="flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleSpeaker}
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all ${
                isSpeakerMuted
                  ? 'bg-amber-600 text-white ring-4 ring-amber-500/30'
                  : 'bg-white/15 hover:bg-white/25 text-white'
              }`}
              title={isSpeakerMuted ? 'Turn speaker on' : 'Mute speaker'}
              aria-label="Toggle Speaker"
            >
              {isSpeakerMuted ? (
                <VolumeX className="w-6 h-6" />
              ) : (
                <Volume2 className="w-6 h-6" />
              )}
            </button>
            <span className="text-[11px] text-white/70 font-medium">Speaker</span>
          </div>

          {/* 3. End Call Button (Visually Prominent Red Button) */}
          <div className="flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={handleEndCall}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-xl hover:shadow-rose-600/50 flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 ring-4 ring-rose-500/30"
              title="End customer care call"
              aria-label="End Call"
            >
              <PhoneOff className="w-6 h-6 fill-current" />
            </button>
            <span className="text-[11px] text-rose-300 font-bold">End Call</span>
          </div>
        </div>
      </div>
    </div>
  );
};
