import { useState, useCallback } from 'react';
import { SupportedLanguage } from '../types';
import { speakText, stopSpeaking, isSpeechSynthesisSupported } from '../services/voice';

export function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const isSupported = isSpeechSynthesisSupported();

  const speak = useCallback(
    (text: string, lang: SupportedLanguage = 'en', onDone?: () => void) => {
      if (!isSupported) {
        if (onDone) onDone();
        return;
      }
      setIsSpeaking(true);
      speakText(text, lang, () => {
        setIsSpeaking(false);
        if (onDone) onDone();
      });
    },
    [isSupported]
  );

  const cancel = useCallback(() => {
    stopSpeaking();
    setIsSpeaking(false);
  }, []);

  return {
    isSpeaking,
    isSupported,
    speak,
    cancel,
  };
}
