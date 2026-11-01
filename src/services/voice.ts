import { SupportedLanguage } from '../types';

export interface VoiceProviderAdapter {
  id: string;
  name: string;
  description: string;
  isAvailableInBrowser: boolean;
  status: 'active' | 'ready_for_key' | 'telephony_planned';
}

export const PLANNED_VOICE_PROVIDERS: VoiceProviderAdapter[] = [
  {
    id: 'web-speech',
    name: 'Browser Web Speech API',
    description: 'Native browser speech recognition and synthesis. Fully functional client-side without API keys.',
    isAvailableInBrowser: true,
    status: 'active',
  },
  {
    id: 'vapi',
    name: 'Vapi Voice-Agent Orchestration',
    description: 'Planned low-latency bi-directional voice pipeline, interruption handling, and tool-call routing.',
    isAvailableInBrowser: false,
    status: 'ready_for_key',
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs Neural Voice Synthesis',
    description: 'Planned hyper-realistic, multilingual conversational voice models with emotional inflection.',
    isAvailableInBrowser: false,
    status: 'ready_for_key',
  },
  {
    id: 'twilio',
    name: 'Twilio Telephony & SIP Trunking',
    description: 'Planned carrier PSTN connectivity for inbound customer phone calls and SMS OTP delivery.',
    isAvailableInBrowser: false,
    status: 'telephony_planned',
  },
];

/**
 * Maps language code to standard BCP 47 speech locale
 */
export function getSpeechLocale(lang: SupportedLanguage): string {
  switch (lang) {
    case 'hi':
      return 'hi-IN';
    case 'kn':
      return 'kn-IN';
    case 'en':
    default:
      return 'en-IN';
  }
}

/**
 * Checks if browser SpeechRecognition is available in the current window
 */
export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
}

/**
 * Checks if browser speechSynthesis is available
 */
export function isSpeechSynthesisSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'speechSynthesis' in window;
}

let activeUtterance: SpeechSynthesisUtterance | null = null;

/**
 * Speaks text using browser SpeechSynthesis with voice cancellation
 */
export function speakText(
  text: string,
  lang: SupportedLanguage = 'en',
  onEnd?: () => void
): void {
  if (!isSpeechSynthesisSupported()) {
    if (onEnd) onEnd();
    return;
  }

  try {
    window.speechSynthesis.cancel(); // Stop any pending utterance
  } catch {
    // ignore
  }

  // Clean markdown or bracketed technical citations before speaking
  const cleanSpokenText = text
    .replace(/According to [^:]+:\s*/i, '')
    .replace(/\[\d+\]/g, '')
    .replace(/[#*`_]/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .trim();

  if (!cleanSpokenText) {
    if (onEnd) onEnd();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(cleanSpokenText);
  utterance.lang = getSpeechLocale(lang);
  utterance.rate = 1.0;
  utterance.pitch = 1.0;
  activeUtterance = utterance;

  let hasEnded = false;
  const finish = () => {
    if (!hasEnded) {
      hasEnded = true;
      activeUtterance = null;
      if (onEnd) onEnd();
    }
  };

  utterance.onend = finish;
  utterance.onerror = finish;

  try {
    window.speechSynthesis.speak(utterance);
  } catch {
    finish();
  }
}

/**
 * Cancels active speech playback
 */
export function stopSpeaking(): void {
  if (isSpeechSynthesisSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  activeUtterance = null;
}
