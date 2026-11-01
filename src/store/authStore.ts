import { create } from 'zustand';
import { CustomerProfile, UserRole, SecondVerificationState } from '../types';
import { getSession, logout as apiLogout } from '../services/auth';
import { getSecondVerificationState, clearSecondVerification } from '../services/customer';

import { MOCK_CUSTOMERS } from '../data/customers';

interface AuthState {
  customer: CustomerProfile | null;
  role: UserRole;
  isAuthenticated: boolean;
  secondVerification: SecondVerificationState;
  login: (customer: CustomerProfile, role: UserRole) => void;
  logout: () => Promise<void>;
  setRole: (role: UserRole) => void;
  refreshVerification: () => void;
}

const initialSession = getSession();
const defaultCustomer =
  initialSession?.customer && initialSession.customer.id !== 'ADMIN-01'
    ? initialSession.customer
    : MOCK_CUSTOMERS[0];

export const useAuthStore = create<AuthState>((set) => ({
  customer: defaultCustomer,
  role: 'customer',
  isAuthenticated: true,
  secondVerification: getSecondVerificationState(),

  login: (customer, role) =>
    set({
      customer,
      role,
      isAuthenticated: true,
      secondVerification: getSecondVerificationState(),
    }),

  logout: async () => {
    await apiLogout();
    clearSecondVerification();
    set({
      customer: null,
      role: 'customer',
      isAuthenticated: false,
      secondVerification: { isVerified: false },
    });
  },

  setRole: (role) => set({ role }),

  refreshVerification: () =>
    set({ secondVerification: getSecondVerificationState() }),
}));
