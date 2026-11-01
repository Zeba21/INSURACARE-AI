import { CustomerProfile, UserRole } from '../types';
import { MOCK_CUSTOMERS, DEFAULT_FALLBACK_CUSTOMER } from '../data/customers';
import { simulateLatency } from '../utils/mockLatency';

interface OtpState {
  code: string;
  contact: string;
  type: 'email' | 'sms';
  role: UserRole;
  expiresAt: number;
  attemptsLeft: number;
}

interface AuthSession {
  customer: CustomerProfile;
  role: UserRole;
  token: string;
  loginTime: string;
}

let activeOtp: OtpState | null = null;
let currentSession: AuthSession | null = null;

const SESSION_STORAGE_KEY = 'insuracare_session';

// Initialize session from sessionStorage if present
try {
  const stored = sessionStorage.getItem(SESSION_STORAGE_KEY);
  if (stored) {
    const parsed = JSON.parse(stored);
    if (parsed?.customer?.id === 'ADMIN-01' || parsed?.role === 'admin') {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
      currentSession = null;
    } else {
      currentSession = parsed;
    }
  }
} catch {
  currentSession = null;
}

export async function sendOtp(
  contact: string,
  type: 'email' | 'sms',
  role: UserRole = 'customer'
): Promise<{ otp: string; expiresAt: number; type: 'email' | 'sms' }> {
  await simulateLatency(400, 700);

  // Generate a random 6-digit OTP (for easy testing, 123456 is also accepted or random code is shown in toast)
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 120000; // 2 minutes

  activeOtp = {
    code,
    contact: contact.trim().toLowerCase(),
    type,
    role,
    expiresAt,
    attemptsLeft: 3,
  };

  return { otp: code, expiresAt, type };
}

export function getActiveOtp(): OtpState | null {
  return activeOtp;
}

export async function verifyOtp(inputCode: string): Promise<{
  success: boolean;
  customer?: CustomerProfile;
  role?: UserRole;
  error?: string;
  attemptsLeft?: number;
}> {
  await simulateLatency(400, 700);

  if (!activeOtp) {
    return {
      success: false,
      error: 'No active verification code found. Please request a new code.',
    };
  }

  if (Date.now() > activeOtp.expiresAt) {
    activeOtp = null;
    return {
      success: false,
      error: 'This verification code has expired. Please request a new one.',
    };
  }

  if (activeOtp.attemptsLeft <= 0) {
    activeOtp = null;
    return {
      success: false,
      error: 'Too many incorrect attempts. Please request a fresh code.',
    };
  }

  // Accept generated OTP or universal demo code "123456" for convenience
  const isMatch = inputCode === activeOtp.code || inputCode === '123456';

  if (!isMatch) {
    activeOtp.attemptsLeft -= 1;
    if (activeOtp.attemptsLeft <= 0) {
      activeOtp = null;
      return {
        success: false,
        error: "Too many incorrect attempts. Please request a new code.",
        attemptsLeft: 0,
      };
    }
    return {
      success: false,
      error: `That code doesn't match. ${activeOtp.attemptsLeft} attempt(s) remaining.`,
      attemptsLeft: activeOtp.attemptsLeft,
    };
  }

  // Match contact with demo customer or assign fallback
  const cleanedContact = activeOtp.contact.replace(/\D/g, '');
  const matchedCustomer =
    MOCK_CUSTOMERS.find((c) => {
      const cPhone = c.phone.replace(/\D/g, '');
      return (
        c.email.toLowerCase() === activeOtp!.contact.toLowerCase() ||
        (cleanedContact && cPhone.includes(cleanedContact))
      );
    }) || {
      ...DEFAULT_FALLBACK_CUSTOMER,
      email: activeOtp.type === 'email' ? activeOtp.contact : DEFAULT_FALLBACK_CUSTOMER.email,
      phone: activeOtp.type === 'sms' ? `+91 ${activeOtp.contact}` : DEFAULT_FALLBACK_CUSTOMER.phone,
    };

  const role = activeOtp.role;
  const session: AuthSession = {
    customer: matchedCustomer,
    role,
    token: `sim-tok-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    loginTime: new Date().toISOString(),
  };

  currentSession = session;
  sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  activeOtp = null;

  return { success: true, customer: matchedCustomer, role };
}

export function getSession(): AuthSession | null {
  if (currentSession && currentSession.customer?.id !== 'ADMIN-01') return currentSession;
  try {
    const stored = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed?.customer?.id === 'ADMIN-01' || parsed?.role === 'admin') {
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
        currentSession = null;
        return null;
      }
      currentSession = parsed;
      return currentSession;
    }
  } catch {
    // Ignore error
  }
  return null;
}

export async function logout(): Promise<void> {
  await simulateLatency(200, 400);
  currentSession = null;
  activeOtp = null;
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
  sessionStorage.removeItem('insuracare_second_verification');
}

/**
 * Switch role for demonstration purposes (Customer / Agent / Admin)
 */
export function setDemoRole(role: UserRole): void {
  if (currentSession) {
    currentSession.role = role;
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentSession));
  }
}
