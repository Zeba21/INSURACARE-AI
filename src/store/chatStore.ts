import { create } from 'zustand';
import { ChatMessage, InsuranceType } from '../types';

interface ActiveClause {
  title: string;
  clause: string;
  page: number;
  clauseNumber?: string;
  section?: string;
  confidence?: number;
}

interface ChatState {
  messages: Record<InsuranceType, ChatMessage[]>;
  activeSourceClause: ActiveClause | null;
  isThinking: boolean;
  isListening: boolean;
  transcript: string;
  isSpeaking: boolean;
  addMessage: (type: InsuranceType, message: ChatMessage) => void;
  clearMessages: (type: InsuranceType) => void;
  setActiveSourceClause: (clause: ActiveClause | null) => void;
  setThinking: (isThinking: boolean) => void;
  setListening: (isListening: boolean) => void;
  setTranscript: (text: string) => void;
  setSpeaking: (isSpeaking: boolean) => void;
}

// Initial welcoming message for each product
const INITIAL_MESSAGES: Record<InsuranceType, ChatMessage[]> = {
  health: [
    {
      id: 'init-hlt',
      sender: 'assistant',
      text: "Hello! I am your Health Insurance Assistant. Ask me about in-patient hospitalisation, waiting periods, room rent limits, pre-existing diseases, or say 'I want to start a claim'.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ],
  motor: [
    {
      id: 'init-mtr',
      sender: 'assistant',
      text: "Hello! I am your Motor Insurance Assistant. Ask me about own-damage coverage, Zero Depreciation, No Claim Bonus (NCB), IDV value, cashless garages, or vehicle accident claims.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ],
  life: [
    {
      id: 'init-lif',
      sender: 'assistant',
      text: "Hello! I am your Life Insurance Assistant. Inquire about nominee rules, death benefits, maturity payouts, grace periods, surrender values, or policy continuation.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ],
  travel: [
    {
      id: 'init-trv',
      sender: 'assistant',
      text: "Hello! I am your Travel Insurance Assistant. Ask about overseas medical emergencies, flight delays, lost baggage, passport loss replacement, or trip cancellation procedures.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ],
};

export const useChatStore = create<ChatState>((set) => ({
  messages: INITIAL_MESSAGES,
  activeSourceClause: null,
  isThinking: false,
  isListening: false,
  transcript: '',
  isSpeaking: false,

  addMessage: (type, message) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [type]: [...(state.messages[type] || []), message],
      },
    })),

  clearMessages: (type) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [type]: INITIAL_MESSAGES[type] || [],
      },
      activeSourceClause: null,
    })),

  setActiveSourceClause: (clause) => set({ activeSourceClause: clause }),
  setThinking: (isThinking) => set({ isThinking }),
  setListening: (isListening) => set({ isListening }),
  setTranscript: (transcript) => set({ transcript }),
  setSpeaking: (isSpeaking) => set({ isSpeaking }),
}));
