import { Policy } from '../types';

/**
 * Fictional Demo Insurance Policies for InsuraCare AI Platform
 * These records represent sample insurance data for demonstration purposes.
 */
export const MOCK_POLICIES: Policy[] = [
  // 1. Health Insurance (Customer: Aarav Sharma - CUST-1001)
  {
    id: "HLT-2026-1042",
    policyNumber: "HLT-2026-1042",
    product: "health",
    title: "Health Secure Plus",
    coverageSummary: "Comprehensive health insurance covering in-patient hospitalisation, pre and post-hospitalisation medical expenses, ICU charges, and daycare procedures across 10,000+ cashless network hospitals.",
    sumInsured: "₹10,00,000",
    startDate: "2026-01-01",
    expiryDate: "2026-12-31",
    premiumAmount: "₹12,500 / year",
    premiumDueDate: "2026-12-15",
    status: "active",
    customerId: "CUST-1001",
    nominee: "Shalini Sharma (Spouse)",
    bankAccountMasked: "HDFC Bank ending in •••• 4492",
    deductible: "₹0 (Zero Deductible)",
    coPay: "0% across network hospitals",
    emergencyContact: "+91 9876543211 (Shalini Sharma)"
  },

  // 2. Motor Insurance (Customer: Aarav Sharma - CUST-1001)
  {
    id: "MOT-2026-2081",
    policyNumber: "MOT-2026-2081",
    product: "motor",
    title: "Motor Protect Comprehensive",
    coverageSummary: "Full Own Damage and Third-Party Liability coverage with Zero Depreciation add-on, 24/7 Roadside Assistance, and engine protection for Hyundai i20 (KA-01-MJ-2081).",
    sumInsured: "₹6,50,000 (IDV)",
    startDate: "2026-02-15",
    expiryDate: "2027-02-14",
    premiumAmount: "₹8,400 / year",
    premiumDueDate: "2027-02-01",
    status: "active",
    customerId: "CUST-1001",
    idv: "₹6,50,000",
    ncb: "35% (3 claim-free consecutive years)",
    bankAccountMasked: "HDFC Bank ending in •••• 4492",
    emergencyContact: "+91 9876543211 (Shalini Sharma)"
  },

  // 3. Life Insurance (Customer: Priya Nair - CUST-1002)
  {
    id: "LIF-2026-3015",
    policyNumber: "LIF-2026-3015",
    product: "life",
    title: "Life Secure Term Plan",
    coverageSummary: "Pure term life protection offering complete financial security with terminal illness payout and accidental total permanent disability rider benefit across a 25-year tenure.",
    sumInsured: "₹50,00,000",
    startDate: "2026-03-01",
    expiryDate: "2051-02-28",
    premiumAmount: "₹9,800 / year",
    premiumDueDate: "2027-03-01",
    status: "active",
    customerId: "CUST-1002",
    nominee: "Demo Nominee",
    bankAccountMasked: "SBI ending in •••• 8109",
    emergencyContact: "+91 9823456782 (Demo Contact)"
  },

  // 4. Travel Insurance (Customer: Priya Nair - CUST-1002)
  {
    id: "TRV-2026-4022",
    policyNumber: "TRV-2026-4022",
    product: "travel",
    title: "Global Travel Protect",
    coverageSummary: "International overseas travel insurance covering emergency medical expenses, trip cancellation, baggage delay, and passport loss for single-trip travel to Singapore.",
    sumInsured: "₹5,00,000",
    startDate: "2026-12-10",
    expiryDate: "2026-12-20",
    premiumAmount: "₹1,250",
    premiumDueDate: "Paid",
    status: "active",
    customerId: "CUST-1002",
    nominee: "Demo Nominee",
    bankAccountMasked: "SBI ending in •••• 8109",
    emergencyContact: "+91 9823456782"
  },

  // Additional demo policies for other customers
  {
    id: "HLT-2026-5512",
    policyNumber: "HLT-2026-5512",
    product: "health",
    title: "Health Secure Plus",
    coverageSummary: "Individual comprehensive hospitalization and preventative wellness coverage.",
    sumInsured: "₹10,00,000",
    startDate: "2026-01-10",
    expiryDate: "2026-12-31",
    premiumAmount: "₹12,500 / year",
    premiumDueDate: "2026-12-20",
    status: "active",
    customerId: "CUST-1003",
    nominee: "Soma Sengupta (Spouse)",
    bankAccountMasked: "Axis Bank ending in •••• 3311"
  },
  {
    id: "MOT-2026-7789",
    policyNumber: "MOT-2026-7789",
    product: "motor",
    title: "Motor Protect Comprehensive",
    coverageSummary: "Comprehensive insurance coverage for vehicle damage and liability.",
    sumInsured: "₹6,50,000 (IDV)",
    startDate: "2026-03-15",
    expiryDate: "2027-03-14",
    premiumAmount: "₹8,400 / year",
    premiumDueDate: "2027-03-01",
    status: "active",
    customerId: "CUST-1004",
    idv: "₹6,50,000",
    bankAccountMasked: "ICICI Bank ending in •••• 9012"
  }
];
