import { CustomerProfile, SecondVerificationState } from '../types';
import { MOCK_CUSTOMERS, DEFAULT_FALLBACK_CUSTOMER } from '../data/customers';
import { MOCK_POLICIES } from '../data/policies';
import { simulateLatency } from '../utils/mockLatency';

const SECOND_VERIFY_KEY = 'insuracare_second_verification';

export async function getCustomerById(id: string): Promise<CustomerProfile | null> {
  await simulateLatency(300, 600);
  const found = MOCK_CUSTOMERS.find((c) => c.id === id);
  if (found) return found;
  if (id === DEFAULT_FALLBACK_CUSTOMER.id) return DEFAULT_FALLBACK_CUSTOMER;
  return null;
}

/**
 * Validates second verification (policy number + DOB)
 * Crucial security rule: does not leak whether a policy belongs to someone else
 */
export async function verifySecondFactor(
  customerId: string,
  policyNumber: string,
  dob: string
): Promise<{ success: boolean; error?: string }> {
  await simulateLatency(500, 900);

  const cleanPolicy = policyNumber.trim().toUpperCase();
  const cleanDob = dob.trim();

  // Find customer
  const customer =
    MOCK_CUSTOMERS.find((c) => c.id === customerId) ||
    (customerId === DEFAULT_FALLBACK_CUSTOMER.id ? DEFAULT_FALLBACK_CUSTOMER : null);

  if (!customer) {
    return {
      success: false,
      error: 'Customer profile not found. Please log in again.',
    };
  }

  // Find policy
  const policy = MOCK_POLICIES.find((p) => p.policyNumber.toUpperCase() === cleanPolicy);

  // Validate policy belongs to customer and DOB matches customer's record
  const policyBelongsToCustomer = policy && (policy.customerId === customerId || customer.policyIds.includes(policy.policyNumber));
  const dobMatches = customer.dob === cleanDob;

  if (policyBelongsToCustomer && dobMatches) {
    const verificationState: SecondVerificationState = {
      isVerified: true,
      verifiedAt: new Date().toISOString(),
      policyNumber: cleanPolicy,
      dob: cleanDob,
    };
    sessionStorage.setItem(SECOND_VERIFY_KEY, JSON.stringify(verificationState));
    return { success: true };
  }

  return {
    success: false,
    error: 'The provided policy number or date of birth does not match our records. Please verify your details and try again.',
  };
}

export function getSecondVerificationState(): SecondVerificationState {
  try {
    const raw = sessionStorage.getItem(SECOND_VERIFY_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Ignore error
  }
  return { isVerified: false };
}

export function clearSecondVerification(): void {
  sessionStorage.removeItem(SECOND_VERIFY_KEY);
}
