export type InsuranceType = 'health' | 'motor' | 'life' | 'travel';

export type UserRole = 'customer' | 'agent' | 'admin';

export type SupportedLanguage = 'en' | 'hi' | 'kn';

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string; // Indian +91 format, 10 digits
  dob: string; // YYYY-MM-DD
  avatarUrl?: string;
  city: string;
  role?: UserRole;
  policyIds: string[];
  claimIds: string[];
}

export type PolicyStatus = 'active' | 'expiring' | 'lapsed';

export interface Policy {
  id: string;
  policyNumber: string;
  product: InsuranceType;
  title: string;
  coverageSummary: string;
  sumInsured: string;
  startDate: string;
  expiryDate: string;
  premiumAmount: string;
  premiumDueDate: string;
  status: PolicyStatus;
  customerId: string;
  // Sensitive fields requiring second verification:
  nominee?: string;
  bankAccountMasked?: string;
  deductible?: string;
  coPay?: string;
  idv?: string;
  ncb?: string;
  emergencyContact?: string;
}

export type ClaimStatus =
  | 'submitted'
  | 'under_review'
  | 'documents_required'
  | 'approved'
  | 'settled';

export interface ClaimTimelineItem {
  status: ClaimStatus;
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
  current?: boolean;
}

export interface ClaimDocument {
  id: string;
  name: string;
  description: string;
  required: boolean;
  isAvailable: boolean;
}

export interface Claim {
  id: string;
  claimNumber: string;
  policyId: string;
  policyNumber: string;
  product: InsuranceType;
  customerId: string;
  incidentDate: string;
  submissionDate: string;
  lastUpdatedDate: string;
  status: ClaimStatus;
  estimatedAmount: string;
  approvedAmount?: string;
  description: string;
  hospitalOrGarageOrVendor?: string;
  timeline: ClaimTimelineItem[];
  documents: ClaimDocument[];
  guidanceNextSteps?: string[];
}

export interface KnowledgeClause {
  id: string;
  insuranceType: InsuranceType;
  policyName: string;
  policyVersion: string;
  section: string;
  clauseNumber: string;
  pageNumber: number;
  title: string;
  content: string;
  keywords: string[];
  language?: string;
  translations?: {
    hi?: {
      title: string;
      content: string;
    };
    kn?: {
      title: string;
      content: string;
    };
  };
}

export interface RagResult {
  text: string;
  sourceTitle: string;
  sourceClause: string;
  sourcePage: number;
  clauseNumber?: string;
  section?: string;
  confidence: number;
  fallbackLanguage?: boolean;
  isWrongProduct?: boolean;
  suggestedProduct?: InsuranceType;
  isLowConfidence?: boolean;
  triggerClaimGuidance?: boolean;
  triggerSecondVerification?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  inputMode?: 'text' | 'voice';
  sourceTitle?: string;
  sourceClause?: string;
  sourcePage?: number;
  clauseNumber?: string;
  section?: string;
  confidence?: number;
  fallbackLanguage?: boolean;
  isWrongProduct?: boolean;
  suggestedProduct?: InsuranceType;
  isLowConfidence?: boolean;
  suggestedActions?: Array<{
    label: string;
    action: string;
    payload?: any;
  }>;
}

export interface HandoffSession {
  id: string;
  customerId: string;
  customerName: string;
  insuranceType: InsuranceType;
  language: SupportedLanguage;
  verificationStatus: boolean;
  issueSummary: string;
  questionsAsked: string[];
  documentsMentioned: string[];
  ragSourcesUsed: string[];
  reason: string;
  status: 'waiting' | 'in_progress' | 'resolved';
  createdAt: string;
  agentNotes?: string[];
  chatHistorySnapshot: ChatMessage[];
}

export interface SecondVerificationState {
  isVerified: boolean;
  verifiedAt?: string;
  policyNumber?: string;
  dob?: string;
}

export interface AdminMetrics {
  retrievalAccuracy: string;
  hallucinationRate: string;
  avgResponseLatencyMs: number;
  latencyByLang: {
    en: number;
    hi: number;
    kn: number;
  };
  totalConversations: number;
  escalationRate: string;
}
