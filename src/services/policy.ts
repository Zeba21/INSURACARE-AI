import { Policy, InsuranceType } from '../types';
import { MOCK_POLICIES } from '../data/policies';
import { simulateLatency } from '../utils/mockLatency';
import { getSecondVerificationState } from './customer';

export async function getCustomerPolicies(customerId: string): Promise<Policy[]> {
  await simulateLatency(300, 600);

  const targetId = customerId === 'CUST-DEMO-01' ? 'CUST-1001' : customerId;
  const policies = MOCK_POLICIES.filter((p) => p.customerId === targetId);

  const verification = getSecondVerificationState();

  // If not second-verified, mask sensitive details
  return policies.map((policy) => {
    if (!verification.isVerified) {
      return {
        ...policy,
        nominee: '•••••••• (Verification required)',
        bankAccountMasked: '•••• •••• •••• (Verification required)',
        deductible: undefined,
        coPay: undefined,
      };
    }
    return policy;
  });
}

export async function getPolicyByProduct(
  customerId: string,
  product: InsuranceType
): Promise<Policy | null> {
  await simulateLatency(300, 600);
  const policies = await getCustomerPolicies(customerId);
  return policies.find((p) => p.product === product) || null;
}

export async function getPolicyByNumber(policyNumber: string): Promise<Policy | null> {
  await simulateLatency(300, 600);
  const policy = MOCK_POLICIES.find(
    (p) => p.policyNumber.toUpperCase() === policyNumber.trim().toUpperCase()
  );
  return policy || null;
}
