import { useState, useEffect, useRef, useCallback } from 'react';
import { SupportedLanguage } from '../types';
import { getSpeechLocale, isSpeechRecognitionSupported } from '../services/voice';

interface UseSpeechRecognitionOptions {
  language: SupportedLanguage;
  onResult?: (transcript: string) => void;
  onError?: (error: string) => void;
}

export function useSpeechRecognition({
  language,
  onResult,
  onError,
}: UseSpeechRecognitionOptions) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  const isSupported = isSpeechRecognitionSupported();

  const onResultRef = useRef(onResult);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onResultRef.current = onResult;
    onErrorRef.current = onError;
  }, [onResult, onError]);

  useEffect(() => {
    if (!isSupported) return;

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = getSpeechLocale(language);

    recognition.onstart = () => {
      setIsListening(true);
      setError(null);
    };

    recognition.onresult = (event: any) => {
      let current = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        current += event.results[i][0].transcript;
      }
      setTranscript(current);
      if (event.results[event.results.length - 1].isFinal) {
        if (onResultRef.current) {
          onResultRef.current(current);
        }
      }
    };

    recognition.onerror = (event: any) => {
      setIsListening(false);
      let errMsg = 'Speech recognition error occurred.';
      if (event.error === 'not-allowed') {
        errMsg = 'Microphone permission was denied. Please allow microphone access in your browser.';
      } else if (event.error === 'no-speech') {
        errMsg = 'No speech was detected. Please try speaking again.';
      } else if (event.error === 'audio-capture') {
        errMsg = 'No microphone device was detected.';
      }
      setError(errMsg);
      if (onErrorRef.current) onErrorRef.current(errMsg);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      try {
        recognition.abort();
      } catch {
        // cleanup
      }
    };
  }, [language, isSupported]);

  const startListening = useCallback(() => {
    if (!isSupported) {
      const msg = 'Speech recognition is not supported in this browser. Please use text input or Chrome.';
      setError(msg);
      if (onError) onError(msg);
      return;
    }

    setError(null);
    setTranscript('');
    try {
      recognitionRef.current?.start();
    } catch {
      // If already started or aborting, re-invoke
      try {
        recognitionRef.current?.abort();
        recognitionRef.current?.start();
      } catch (e: any) {
        setError(e.message || 'Could not start microphone');
      }
    }
  }, [isSupported, onError]);

  const stopListening = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // cleanup
    }
    setIsListening(false);
  }, []);

  return {
    isListening,
    transcript,
    error,
    isSupported,
    startListening,
    stopListening,
    setTranscript,
  };
}
