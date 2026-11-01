import { CustomerProfile } from '../types';

/**
 * Fictional Demo Customers for InsuraCare AI Platform
 * All profiles represent sample demonstration policyholders.
 */
export const MOCK_CUSTOMERS: CustomerProfile[] = [
  {
    id: "CUST-1001",
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "+91 9876543210",
    dob: "1988-06-15",
    city: "Bengaluru, Karnataka",
    role: "customer",
    policyIds: ["HLT-2026-1042", "MOT-2026-2081"],
    claimIds: ["CLM-2026-1001", "CLM-2026-1002", "CLM-2026-2001", "CLM-2026-2002"]
  },
  {
    id: "CUST-1002",
    name: "Priya Nair",
    email: "priya.nair@example.com",
    phone: "+91 9823456781",
    dob: "1992-11-24",
    city: "Kochi, Kerala",
    role: "customer",
    policyIds: ["LIF-2026-3015", "TRV-2026-4022"],
    claimIds: ["CLM-2026-3001", "CLM-2026-4001"]
  },
  {
    id: "CUST-1003",
    name: "Vikram Sengupta",
    email: "vikram.s@example.com",
    phone: "+91 9910234567",
    dob: "1982-04-10",
    city: "Kolkata, West Bengal",
    role: "customer",
    policyIds: ["HLT-2026-5512"],
    claimIds: []
  },
  {
    id: "CUST-1004",
    name: "Ananya Deshmukh",
    email: "ananya.d@example.com",
    phone: "+91 9765432109",
    dob: "1995-08-30",
    city: "Pune, Maharashtra",
    role: "customer",
    policyIds: ["MOT-2026-7789"],
    claimIds: []
  }
];

// Fallback fictional profile for demo logins with unregistered emails or phone numbers
export const DEFAULT_FALLBACK_CUSTOMER: CustomerProfile = {
  id: "CUST-DEMO-01",
  name: "Aarav Sharma",
  email: "aarav.sharma@example.com",
  phone: "+91 9876543210",
  dob: "1988-06-15",
  city: "Bengaluru, Karnataka",
  role: "customer",
  policyIds: ["HLT-2026-1042", "MOT-2026-2081"],
  claimIds: ["CLM-2026-1001", "CLM-2026-1002", "CLM-2026-2001", "CLM-2026-2002"]
};
