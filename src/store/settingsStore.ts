import { create } from 'zustand';
import { SupportedLanguage } from '../types';
import i18n from '../i18n';

interface SettingsState {
  language: SupportedLanguage;
  speakReplies: boolean;
  setLanguage: (lang: SupportedLanguage) => void;
  toggleSpeakReplies: () => void;
}

const savedLang = (localStorage.getItem('insuracare_lang') as SupportedLanguage) || 'en';
const savedSpeak = localStorage.getItem('insuracare_speak') !== 'false';

export const useSettingsStore = create<SettingsState>((set) => ({
  language: savedLang,
  speakReplies: savedSpeak,

  setLanguage: (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('insuracare_lang', lang);
    set({ language: lang });
  },

  toggleSpeakReplies: () =>
    set((state) => {
      const next = !state.speakReplies;
      localStorage.setItem('insuracare_speak', String(next));
      return { speakReplies: next };
    }),
}));
