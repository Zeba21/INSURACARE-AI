import { HandoffSession, InsuranceType, SupportedLanguage, ChatMessage } from '../types';
import { simulateLatency } from '../utils/mockLatency';

const HANDOFF_STORAGE_KEY = 'insuracare_handoff_sessions';

// Initial mock sessions so agent portal is lively even on first load
const INITIAL_SESSIONS: HandoffSession[] = [
  {
    id: 'HND-901',
    customerId: 'CUST-1002',
    customerName: 'Priya Nair',
    insuranceType: 'health',
    language: 'en',
    verificationStatus: true,
    issueSummary: 'Cataract surgery claim pre-authorisation delay inquiry.',
    questionsAsked: [
      'Is cataract extraction covered under my policy?',
      'Why is pre-auth taking longer than 24 hours at Aster Medcity?',
    ],
    documentsMentioned: ['Discharge Summary', 'Doctor prescription'],
    ragSourcesUsed: ['In-Patient Hospitalisation Expenses (Clause 2.1)'],
    reason: 'Customer requested human assistance to expedite hospital TPA coordination.',
    status: 'in_progress',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    agentNotes: ['Contacted Aster Medcity TPA desk. Expected clearance by 5 PM.'],
    chatHistorySnapshot: [],
  },
];

function getStoredSessions(): HandoffSession[] {
  try {
    const raw = localStorage.getItem(HANDOFF_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback
  }
  return INITIAL_SESSIONS;
}

function saveStoredSessions(sessions: HandoffSession[]): void {
  try {
    localStorage.setItem(HANDOFF_STORAGE_KEY, JSON.stringify(sessions));
  } catch {
    // fallback
  }
}

export async function createHandoffSession(params: {
  customerId: string;
  customerName: string;
  insuranceType: InsuranceType;
  language: SupportedLanguage;
  verificationStatus: boolean;
  chatHistory: ChatMessage[];
  escalationReason?: string;
}): Promise<HandoffSession> {
  await simulateLatency(400, 700);

  const sessionId = `HND-${Math.floor(1000 + Math.random() * 9000)}`;

  // Extract questions asked
  const userMessages = params.chatHistory.filter((m) => m.sender === 'user');
  const questionsAsked = userMessages.map((m) => m.text);

  // Extract RAG sources used
  const ragSourcesUsed = params.chatHistory
    .filter((m) => m.sourceTitle)
    .map((m) => `${m.sourceTitle} (${m.clauseNumber || 'Ref'})`);

  // Summarize primary issue in one clean sentence
  const firstQuery = userMessages[0]?.text || 'General policy assistance inquiry';
  const issueSummary =
    userMessages.length > 0
      ? `Customer inquired regarding: "${firstQuery.slice(0, 80)}${firstQuery.length > 80 ? '...' : ''}"`
      : 'Customer requested direct human agent transfer.';

  // Scan for mentioned documents
  const allText = params.chatHistory.map((m) => m.text).join(' ').toLowerCase();
  const docs: string[] = [];
  if (allText.includes('bill')) docs.push('Hospital Bills');
  if (allText.includes('discharge')) docs.push('Discharge Summary');
  if (allText.includes('licence') || allText.includes('license')) docs.push('Driving Licence');
  if (allText.includes('rc')) docs.push('RC Copy');
  if (allText.includes('fir')) docs.push('Police FIR');
  if (allText.includes('cheque')) docs.push('Cancelled Cheque');

  const newSession: HandoffSession = {
    id: sessionId,
    customerId: params.customerId,
    customerName: params.customerName,
    insuranceType: params.insuranceType,
    language: params.language,
    verificationStatus: params.verificationStatus,
    issueSummary,
    questionsAsked: questionsAsked.slice(-4), // Last 4 questions
    documentsMentioned: docs.length > 0 ? docs : ['Standard Claim Documents'],
    ragSourcesUsed: Array.from(new Set(ragSourcesUsed)).slice(-3),
    reason: params.escalationReason || 'Customer requested human support transfer during AI chat.',
    status: 'waiting',
    createdAt: new Date().toISOString(),
    agentNotes: [],
    chatHistorySnapshot: params.chatHistory,
  };

  const current = getStoredSessions();
  const updated = [newSession, ...current];
  saveStoredSessions(updated);

  return newSession;
}

export async function getHandoffSessionById(sessionId: string): Promise<HandoffSession | null> {
  await simulateLatency(300, 500);
  const sessions = getStoredSessions();
  return sessions.find((s) => s.id === sessionId) || null;
}

export async function getAllHandoffSessions(): Promise<HandoffSession[]> {
  await simulateLatency(300, 600);
  return getStoredSessions();
}

export async function updateSessionStatus(
  sessionId: string,
  status: 'waiting' | 'in_progress' | 'resolved'
): Promise<HandoffSession | null> {
  await simulateLatency(200, 400);
  const sessions = getStoredSessions();
  const index = sessions.findIndex((s) => s.id === sessionId);
  if (index === -1) return null;

  sessions[index].status = status;
  saveStoredSessions(sessions);
  return sessions[index];
}

export async function addSessionNote(
  sessionId: string,
  noteText: string
): Promise<HandoffSession | null> {
  await simulateLatency(200, 400);
  const sessions = getStoredSessions();
  const index = sessions.findIndex((s) => s.id === sessionId);
  if (index === -1) return null;

  if (!sessions[index].agentNotes) {
    sessions[index].agentNotes = [];
  }
  sessions[index].agentNotes!.push(
    `[${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}] ${noteText}`
  );

  saveStoredSessions(sessions);
  return sessions[index];
}
