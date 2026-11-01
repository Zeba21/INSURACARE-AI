import { Claim, InsuranceType } from '../types';
import { MOCK_CLAIMS } from '../data/claims';
import { simulateLatency } from '../utils/mockLatency';

// In-memory store for session changes (document toggles etc.)
let claimsStore: Claim[] = JSON.parse(JSON.stringify(MOCK_CLAIMS));

export async function getClaims(customerId: string): Promise<Claim[]> {
  await simulateLatency(300, 600);
  if (customerId === 'CUST-DEMO-01') {
    return claimsStore.filter((c) => c.customerId === 'CUST-1001');
  }
  return claimsStore.filter((c) => c.customerId === customerId);
}

export async function getClaimById(claimId: string): Promise<Claim | null> {
  await simulateLatency(300, 600);
  const claim = claimsStore.find((c) => c.id === claimId || c.claimNumber === claimId);
  return claim || null;
}

export async function toggleClaimDocument(
  claimId: string,
  docId: string
): Promise<Claim | null> {
  await simulateLatency(200, 400);
  const claimIndex = claimsStore.findIndex((c) => c.id === claimId);
  if (claimIndex === -1) return null;

  const claim = claimsStore[claimIndex];
  claim.documents = claim.documents.map((d) =>
    d.id === docId ? { ...d, isAvailable: !d.isAvailable } : d
  );

  claimsStore[claimIndex] = claim;
  return claim;
}

export async function createGuidedClaim(
  product: InsuranceType,
  customerId: string,
  incidentDate: string,
  description: string,
  selectedDocuments: string[]
): Promise<Claim> {
  await simulateLatency(600, 1000);

  const newId = `CLM-2024-${Math.floor(1000 + Math.random() * 9000)}`;
  const newClaim: Claim = {
    id: newId,
    claimNumber: newId,
    policyId: `POL-${product.toUpperCase().slice(0, 3)}-2024`,
    policyNumber: `POL-${product.toUpperCase().slice(0, 3)}-2024`,
    product,
    customerId,
    incidentDate,
    submissionDate: new Date().toISOString().split('T')[0],
    lastUpdatedDate: new Date().toISOString().split('T')[0],
    status: 'submitted',
    estimatedAmount: 'Under review',
    description,
    timeline: [
      {
        status: 'submitted',
        title: 'Guidance Claim Draft Registered',
        description: 'Customer completed guided AI checklist.',
        timestamp: 'Just now',
        completed: true,
        current: true,
      },
    ],
    documents: selectedDocuments.map((docName, idx) => ({
      id: `DOC-NEW-${idx}`,
      name: docName,
      description: 'Document confirmed in guided checklist',
      required: true,
      isAvailable: true,
    })),
    guidanceNextSteps: [
      'Original hard-copy receipts must be preserved.',
      'Our claims executive will verify your checklist.',
    ],
  };

  claimsStore.unshift(newClaim);
  return newClaim;
}
