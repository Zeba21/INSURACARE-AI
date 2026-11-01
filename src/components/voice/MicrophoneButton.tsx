import React from 'react';
import { Mic, Square, Volume2, Loader2 } from 'lucide-react';

interface MicrophoneButtonProps {
  isListening: boolean;
  isThinking?: boolean;
  isSpeaking?: boolean;
  transcript: string;
  error?: string | null;
  onStart: () => void;
  onStop: () => void;
  onStopSpeaking?: () => void;
  disabled?: boolean;
  isSupported?: boolean;
}

export const MicrophoneButton: React.FC<MicrophoneButtonProps> = ({
  isListening,
  isThinking = false,
  isSpeaking = false,
  transcript,
  error,
  onStart,
  onStop,
  onStopSpeaking,
  disabled = false,
  isSupported = true,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-4 px-2">
      <div className="relative flex items-center justify-center">
        {/* Amber Waveform Rings when listening */}
        {isListening && (
          <>
            <span
              className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-amber-accent/25 animate-ping pointer-events-none"
              style={{ animationDuration: '1.8s' }}
            />
            <span
              className="absolute w-24 h-24 sm:w-26 sm:h-26 rounded-full bg-amber-accent/35 animate-pulse pointer-events-none"
              style={{ animationDuration: '1.2s' }}
            />
          </>
        )}

        {/* Soft Teal Ring when speaking */}
        {isSpeaking && (
          <span
            className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-teal-primary/20 animate-pulse pointer-events-none"
          />
        )}

        {/* Central Stage Button */}
        {isListening ? (
          <button
            onClick={onStop}
            type="button"
            aria-label="Stop recording voice question"
            className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-accent text-white shadow-glow-amber flex items-center justify-center hover:bg-amber-dark transition-all transform hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-accent/50"
          >
            <Square className="w-6 h-6 fill-current text-white" />
          </button>
        ) : isThinking ? (
          <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-navy-gradient text-teal-300 shadow-card flex items-center justify-center border-2 border-teal-primary">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : isSpeaking ? (
          <button
            onClick={onStopSpeaking}
            type="button"
            aria-label="Stop speaking"
            className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-teal-primary text-white shadow-glow-teal flex items-center justify-center hover:bg-teal-dark transition-all transform hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-primary/50"
          >
            <Volume2 className="w-7 h-7 text-white animate-pulse" />
          </button>
        ) : (
          <button
            onClick={onStart}
            type="button"
            disabled={disabled || !isSupported}
            aria-label="Click to speak your policy question"
            className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-teal-gradient text-white shadow-glow-teal flex items-center justify-center hover:opacity-95 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-primary/40 group"
          >
            <Mic className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
          </button>
        )}
      </div>

      {/* State Indicator Text & Live Transcript */}
      <div className="mt-3 text-center max-w-sm">
        {isListening ? (
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-light text-amber-800 text-xs font-bold border border-amber-200 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-amber-accent animate-ping" />
              <span>Listening to speech...</span>
            </div>
            {transcript && (
              <p className="text-xs font-semibold text-navy-dark italic px-3 py-1.5 bg-surface border border-border-subtle rounded-xl shadow-xs">
                "{transcript}"
              </p>
            )}
          </div>
        ) : isThinking ? (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-light text-teal-dark text-xs font-semibold border border-teal-border">
            <span className="w-2 h-2 rounded-full bg-teal-primary animate-ping" />
            <span>Consulting policy knowledge base...</span>
          </div>
        ) : isSpeaking ? (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-light text-teal-dark text-xs font-semibold border border-teal-border">
            <Volume2 className="w-3.5 h-3.5 text-teal-primary animate-pulse" />
            <span>Speaking answer (tap to mute)</span>
          </div>
        ) : (
          <span className="text-xs text-text-muted font-medium">
            {isSupported
              ? 'Tap microphone to speak, or use text below'
              : 'Voice recognition not supported in this browser. Use text input.'}
          </span>
        )}

        {error && (
          <p className="mt-1 text-[11px] text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};
