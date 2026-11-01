import { create } from 'zustand';
import { HandoffSession } from '../types';

interface HandoffState {
  currentSession: HandoffSession | null;
  setCurrentSession: (session: HandoffSession | null) => void;
}

export const useHandoffStore = create<HandoffState>((set) => ({
  currentSession: null,
  setCurrentSession: (session) => set({ currentSession: session }),
}));
