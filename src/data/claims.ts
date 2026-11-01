import { Claim } from '../types';

/**
 * Fictional Demo Claims for InsuraCare AI Platform
 * These records represent sample claim histories across distinct categories and customers.
 */
export const MOCK_CLAIMS: Claim[] = [
  // Claim 1 – Health (Aarav Sharma)
  {
    id: "CLM-2026-1001",
    claimNumber: "CLM-2026-1001",
    policyId: "HLT-2026-1042",
    policyNumber: "HLT-2026-1042",
    product: "health",
    customerId: "CUST-1001",
    incidentDate: "2026-10-10",
    submissionDate: "12 October 2026",
    lastUpdatedDate: "16 October 2026",
    status: "under_review",
    estimatedAmount: "₹45,000",
    approvedAmount: "Pending adjudication",
    description: "In-patient hospitalisation and treatment for acute gastrointestinal illness at Apollo Hospital, Bengaluru.",
    hospitalOrGarageOrVendor: "Apollo Hospital, Bannerghatta Road, Bengaluru",
    timeline: [
      {
        status: "submitted",
        title: "Submitted",
        description: "Pre-authorisation request and initial medical report submitted by hospital TPA desk.",
        timestamp: "12 Oct 2026, 10:15 AM",
        completed: true
      },
      {
        status: "under_review",
        title: "Documents Verified",
        description: "Discharge summary, clinical notes, and photo ID verified by scrutiny officer.",
        timestamp: "14 Oct 2026, 02:30 PM",
        completed: true
      },
      {
        status: "under_review",
        title: "Under Review",
        description: "Assigned medical officer is reviewing operative notes and room rent eligibility.",
        timestamp: "16 Oct 2026, 11:45 AM",
        completed: true,
        current: true
      },
      {
        status: "approved",
        title: "Approved",
        description: "Sanction order issued for direct cashless hospital settlement.",
        timestamp: "Pending completion",
        completed: false
      },
      {
        status: "settled",
        title: "Settled",
        description: "Electronic fund transfer disbursed to hospital billing account.",
        timestamp: "Pending",
        completed: false
      }
    ],
    documents: [
      {
        id: "DOC-1001-1",
        name: "Hospital Discharge Summary",
        description: "Signed summary by attending physician detailing diagnosis, course of treatment, and discharge condition.",
        required: true,
        isAvailable: true
      },
      {
        id: "DOC-1001-2",
        name: "Final Consolidated Hospital Bill",
        description: "Detailed itemized breakdown bill signed by hospital billing authority.",
        required: true,
        isAvailable: true
      },
      {
        id: "DOC-1001-3",
        name: "Pharmacy Invoices & Prescriptions",
        description: "Medicine receipt vouchers corresponding to doctor's daily prescription sheets.",
        required: true,
        isAvailable: true
      },
      {
        id: "DOC-1001-4",
        name: "Diagnostic & Lab Test Reports",
        description: "Ultrasound scan and lab pathology confirmation notes.",
        required: true,
        isAvailable: true
      }
    ],
    guidanceNextSteps: [
      "Medical scrutiny is active and on track for turnaround within 48 business hours.",
      "Cashless approval status will be notified via SMS and updated on your portal.",
      "If you need immediate updates, use Call Customer Care on this claim."
    ]
  },

  // Claim 2 – Health (Aarav Sharma)
  {
    id: "CLM-2026-1002",
    claimNumber: "CLM-2026-1002",
    policyId: "HLT-2026-1042",
    policyNumber: "HLT-2026-1042",
    product: "health",
    customerId: "CUST-1001",
    incidentDate: "2026-09-02",
    submissionDate: "05 September 2026",
    lastUpdatedDate: "10 September 2026",
    status: "approved",
    estimatedAmount: "₹18,500",
    approvedAmount: "₹18,500",
    description: "Daycare diagnostic endoscopy and specialist evaluation for persistent reflux symptoms.",
    hospitalOrGarageOrVendor: "Manipal Hospital, Old Airport Road, Bengaluru",
    timeline: [
      {
        status: "submitted",
        title: "Submitted",
        description: "Daycare claim form and endoscopy procedure invoice submitted.",
        timestamp: "05 Sep 2026, 09:20 AM",
        completed: true
      },
      {
        status: "under_review",
        title: "Documents Verified",
        description: "Biopsy specimen report and daycare procedure records verified.",
        timestamp: "07 Sep 2026, 04:10 PM",
        completed: true
      },
      {
        status: "approved",
        title: "Approved",
        description: "Full amount of ₹18,500 sanctioned with zero co-pay deductions.",
        timestamp: "10 Sep 2026, 03:00 PM",
        completed: true,
        current: true
      },
      {
        status: "settled",
        title: "Settled",
        description: "Direct bank transfer scheduled for reimbursement.",
        timestamp: "Scheduled for payout",
        completed: false
      }
    ],
    documents: [
      {
        id: "DOC-1002-1",
        name: "Daycare Procedure Summary",
        description: "Gastroenterologist report and endoscopy observation records.",
        required: true,
        isAvailable: true
      },
      {
        id: "DOC-1002-2",
        name: "Official Payment Receipt",
        description: "Paid invoice receipt bearing hospital cash counter stamp.",
        required: true,
        isAvailable: true
      }
    ],
    guidanceNextSteps: [
      "Claim approved for the full amount of ₹18,500.",
      "Reimbursement payout is queued for NEFT release to your linked HDFC Bank account."
    ]
  },

  // Claim 3 – Motor (Aarav Sharma)
  {
    id: "CLM-2026-2001",
    claimNumber: "CLM-2026-2001",
    policyId: "MOT-2026-2081",
    policyNumber: "MOT-2026-2081",
    product: "motor",
    customerId: "CUST-1001",
    incidentDate: "2026-10-16",
    submissionDate: "18 October 2026",
    lastUpdatedDate: "20 October 2026",
    status: "documents_required",
    estimatedAmount: "₹32,000",
    approvedAmount: "Pending missing estimate",
    description: "Front bumper assembly, left fog lamp, and fender replacement for Hyundai i20 following low-speed traffic impact.",
    hospitalOrGarageOrVendor: "Trident Hyundai Authorized Service Center, Bengaluru",
    timeline: [
      {
        status: "submitted",
        title: "Submitted",
        description: "Accident intimation and initial photos submitted from service workshop.",
        timestamp: "18 Oct 2026, 11:00 AM",
        completed: true
      },
      {
        status: "documents_required",
        title: "Documents Required",
        description: "Surveyor requires stamped supplementary parts breakdown invoice from workshop.",
        timestamp: "20 Oct 2026, 01:30 PM",
        completed: true,
        current: true
      },
      {
        status: "under_review",
        title: "Under Review",
        description: "Technical surveyor inspection and garage repair assessment.",
        timestamp: "Awaiting documents",
        completed: false
      },
      {
        status: "approved",
        title: "Approved",
        description: "Cashless repair sanction order issued to Trident Hyundai workshop.",
        timestamp: "Pending",
        completed: false
      }
    ],
    documents: [
      {
        id: "DOC-2001-1",
        name: "Driver's License & Vehicle RC",
        description: "Clear copy of insured's valid driver's license and vehicle Registration Certificate.",
        required: true,
        isAvailable: true
      },
      {
        id: "DOC-2001-2",
        name: "Accident Photos & Spot Inspection",
        description: "Clear photographs showing vehicle number plate and bumper impact area.",
        required: true,
        isAvailable: true
      },
      {
        id: "DOC-2001-3",
        name: "Workshop Supplementary Estimate Breakdown",
        description: "Detailed itemized quote for OEM front bumper parts and paint labor charges.",
        required: true,
        isAvailable: false
      }
    ],
    guidanceNextSteps: [
      "Please request Trident Hyundai to upload the supplementary parts breakdown estimate.",
      "Zero Depreciation add-on is active on this policy, covering 100% of plastic and glass replacement parts.",
      "Call customer care if your workshop has not uploaded the invoice."
    ]
  },

  // Claim 4 – Life (Priya Nair)
  {
    id: "CLM-2026-3001",
    claimNumber: "CLM-2026-3001",
    policyId: "LIF-2026-3015",
    policyNumber: "LIF-2026-3015",
    product: "life",
    customerId: "CUST-1002",
    incidentDate: "2026-08-10",
    submissionDate: "20 August 2026",
    lastUpdatedDate: "28 August 2026",
    status: "under_review",
    estimatedAmount: "₹50,00,000",
    approvedAmount: "Medical scrutiny in progress",
    description: "Critical illness accelerated benefit rider claim for specified condition as defined in policy clause 3.2.",
    hospitalOrGarageOrVendor: "Aster Medcity Specialty Hospital, Kochi",
    timeline: [
      {
        status: "submitted",
        title: "Submitted",
        description: "Rider claim application and medical history documents received.",
        timestamp: "20 Aug 2026, 10:00 AM",
        completed: true
      },
      {
        status: "under_review",
        title: "Documents Verified",
        description: "Specialist diagnosis reports, biopsy histopathology, and policy bond verified.",
        timestamp: "25 Aug 2026, 03:15 PM",
        completed: true
      },
      {
        status: "under_review",
        title: "Under Review",
        description: "Chief medical officer review and survival period verification in progress.",
        timestamp: "28 Aug 2026, 05:00 PM",
        completed: true,
        current: true
      },
      {
        status: "approved",
        title: "Approved",
        description: "Sum assured rider disbursement sanction.",
        timestamp: "Pending",
        completed: false
      }
    ],
    documents: [
      {
        id: "DOC-3001-1",
        name: "Original Policy Certificate / Bond",
        description: "Primary policy document copy with nominee endorsement.",
        required: true,
        isAvailable: true
      },
      {
        id: "DOC-3001-2",
        name: "Attending Specialist Medical Certificate",
        description: "Form filled and certified by treating oncology / cardiology consultant.",
        required: true,
        isAvailable: true
      },
      {
        id: "DOC-3001-3",
        name: "Nominee Identity & Bank Account Proof",
        description: "Aadhaar card copy and cancelled cheque with printed name of Demo Nominee.",
        required: true,
        isAvailable: true
      }
    ],
    guidanceNextSteps: [
      "Our senior life claims assessor is reviewing the case records.",
      "The 30-day survival period requirement has been met.",
      "You will receive a call from our dedicated claims counselor regarding next steps."
    ]
  },

  // Claim 5 – Travel (Priya Nair)
  {
    id: "CLM-2026-4001",
    claimNumber: "CLM-2026-4001",
    policyId: "TRV-2026-4022",
    policyNumber: "TRV-2026-4022",
    product: "travel",
    customerId: "CUST-1002",
    incidentDate: "2026-10-21",
    submissionDate: "22 October 2026",
    lastUpdatedDate: "24 October 2026",
    status: "under_review",
    estimatedAmount: "₹12,000",
    approvedAmount: "Processing settlement",
    description: "Checked baggage delay exceeding 14 hours during flight from Bengaluru to Singapore Changi Airport (SQ-503).",
    hospitalOrGarageOrVendor: "Singapore Changi Airport Baggage Services & Singapore Airlines",
    timeline: [
      {
        status: "submitted",
        title: "Submitted",
        description: "Property Irregularity Report (PIR) and boarding pass submitted via customer portal.",
        timestamp: "22 Oct 2026, 02:45 PM",
        completed: true
      },
      {
        status: "under_review",
        title: "Documents Verified",
        description: "Airline baggage tracking confirmation and emergency purchase receipts verified.",
        timestamp: "23 Oct 2026, 11:20 AM",
        completed: true
      },
      {
        status: "under_review",
        title: "Processing",
        description: "Claim calculation of emergency toiletries and clothing allowance under Clause 4.2.",
        timestamp: "24 Oct 2026, 04:00 PM",
        completed: true,
        current: true
      },
      {
        status: "settled",
        title: "Settled",
        description: "Approved allowance of ₹12,000 disbursed to insured's account.",
        timestamp: "Pending disbursement",
        completed: false
      }
    ],
    documents: [
      {
        id: "DOC-4001-1",
        name: "Property Irregularity Report (PIR)",
        description: "Official stamped PIR form issued by Changi Airport baggage desk.",
        required: true,
        isAvailable: true
      },
      {
        id: "DOC-4001-2",
        name: "Airline Boarding Pass & Luggage Tag",
        description: "Original flight boarding pass with baggage receipt sticker.",
        required: true,
        isAvailable: true
      },
      {
        id: "DOC-4001-3",
        name: "Emergency Essential Purchase Receipts",
        description: "Bills for clothing, toiletries, and medication purchased during the delay window.",
        required: true,
        isAvailable: true
      }
    ],
    guidanceNextSteps: [
      "Airline delay confirmation verified at 14 hours and 20 minutes.",
      "Fixed emergency delay allowance of ₹12,000 is processed under Clause 4.2.",
      "Settlement funds will reflect in 24 hours."
    ]
  },

  // Claim 6 – Motor (Aarav Sharma)
  {
    id: "CLM-2026-2002",
    claimNumber: "CLM-2026-2002",
    policyId: "MOT-2026-2081",
    policyNumber: "MOT-2026-2081",
    product: "motor",
    customerId: "CUST-1001",
    incidentDate: "2026-06-30",
    submissionDate: "02 July 2026",
    lastUpdatedDate: "08 July 2026",
    status: "settled",
    estimatedAmount: "₹8,500",
    approvedAmount: "₹8,500",
    description: "Front windshield crack repair and replacement following highway stone chip incident.",
    hospitalOrGarageOrVendor: "Windshield Experts, Indiranagar, Bengaluru",
    timeline: [
      {
        status: "submitted",
        title: "Submitted",
        description: "Cashless windshield claim registered at network center.",
        timestamp: "02 Jul 2026, 10:30 AM",
        completed: true
      },
      {
        status: "under_review",
        title: "Documents Verified",
        description: "Inspection photo and glass crack pattern verified by auto surveyor.",
        timestamp: "04 Jul 2026, 01:15 PM",
        completed: true
      },
      {
        status: "approved",
        title: "Approved",
        description: "Glass replacement sanctioned under Zero Depreciation cover with 0% deduction.",
        timestamp: "06 Jul 2026, 11:00 AM",
        completed: true
      },
      {
        status: "settled",
        title: "Settled",
        description: "Cashless payment of ₹8,500 settled directly with Windshield Experts.",
        timestamp: "08 Jul 2026, 04:30 PM",
        completed: true,
        current: true
      }
    ],
    documents: [
      {
        id: "DOC-2002-1",
        name: "Cashless Satisfaction Voucher",
        description: "Signed voucher confirming windshield installation and leak test.",
        required: true,
        isAvailable: true
      },
      {
        id: "DOC-2002-2",
        name: "Replacement Glass OEM Invoice",
        description: "AIS laminated safety glass warranty certificate.",
        required: true,
        isAvailable: true
      }
    ],
    guidanceNextSteps: [
      "Claim has been fully settled and closed.",
      "Your No Claim Bonus (NCB) was preserved via the zero-penalty windshield endorsement."
    ]
  }
];
