import React, { useState } from 'react';
import { InsuranceType } from '../../types';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { CheckCircle2, Circle, ArrowRight, ArrowLeft, ClipboardList } from 'lucide-react';
import { getProductLabel } from '../../utils/formatters';

interface ClaimGuidanceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  product: InsuranceType;
  onComplete?: () => void;
}

const DEFAULT_DOCS: Record<InsuranceType, Array<{ name: string; desc: string }>> = {
  health: [
    { name: 'Hospital Discharge Summary', desc: 'Summary of clinical diagnosis and surgical notes' },
    { name: 'Itemized Hospital Final Bill & Receipts', desc: 'Breakdown of room, nursing, and medicines' },
    { name: "Doctor's Prescriptions & Lab Reports", desc: 'Pathology, blood tests, and scans' },
    { name: 'Claim Form Duly Filled & Signed', desc: 'Signed by insured or claimant' },
    { name: 'Government ID & Cancelled Bank Cheque', desc: 'Aadhaar / PAN and printed name bank cheque' },
  ],
  motor: [
    { name: 'Driver Permanent Driving Licence', desc: 'Valid at time of accident' },
    { name: 'Vehicle Registration Certificate (RC)', desc: 'Smart card copy' },
    { name: 'Accident Damage Photographs', desc: 'Photos showing number plate and damage area' },
    { name: 'Detailed Garage Repair Estimate', desc: 'Estimate from authorized workshop' },
    { name: 'Police FIR / Panchnama', desc: 'Applicable if third-party injury or theft occurred' },
  ],
  life: [
    { name: 'Municipal Death Certificate', desc: 'Issued by local government registrar' },
    { name: 'Original Policy Bond Document', desc: 'Physical or digital e-policy document' },
    { name: 'Claimant Statement & Nomination Proof', desc: 'Proof of relationship to life assured' },
    { name: 'Medical Treatment & Hospital Records', desc: 'Attending physician statement' },
    { name: 'Nominee Bank Account Proof', desc: 'Cancelled cheque for NEFT settlement' },
  ],
  travel: [
    { name: 'Passport & Immigration Stamp Copies', desc: 'Entry and exit stamps' },
    { name: 'Original Boarding Passes & Tickets', desc: 'Flight booking voucher' },
    { name: 'Airline PIR (Property Irregularity Report)', desc: 'Mandatory for baggage loss/delay' },
    { name: 'Medical Invoices & Prescriptions (Abroad)', desc: 'Foreign hospital emergency bills' },
    { name: 'Completed Travel Claim Form', desc: 'Signed claim intimation' },
  ],
};

export const ClaimGuidanceDrawer: React.FC<ClaimGuidanceDrawerProps> = ({
  isOpen,
  onClose,
  product,
  onComplete,
}) => {
  const [step, setStep] = useState(1);
  const [incidentSummary, setIncidentSummary] = useState('');
  const [incidentDate, setIncidentDate] = useState(new Date().toISOString().split('T')[0]);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const docList = DEFAULT_DOCS[product] || DEFAULT_DOCS.health;

  const toggleDoc = (docName: string) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [docName]: !prev[docName],
    }));
  };

  const completedCount = Object.values(checkedDocs).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / docList.length) * 100);

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleFinish = () => {
    onComplete?.();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Guided Claim Assistant — ${getProductLabel(product)}`}
      maxWidth="max-w-xl"
    >
      <div className="space-y-5">
        {/* Step Indicator */}
        <div className="flex items-center justify-between border-b border-border-subtle pb-3 text-xs font-semibold">
          {[
            { num: 1, label: 'Incident' },
            { num: 2, label: 'Date' },
            { num: 3, label: 'Checklist' },
            { num: 4, label: 'Guidance' },
          ].map((s) => (
            <div
              key={s.num}
              className={`flex items-center gap-1.5 ${
                step === s.num
                  ? 'text-teal-primary font-bold'
                  : step > s.num
                  ? 'text-emerald-700'
                  : 'text-text-secondary'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  step === s.num
                    ? 'bg-teal-primary text-white'
                    : step > s.num
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-gray-100 text-text-secondary'
                }`}
              >
                {s.num}
              </span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Step 1: What Happened? */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-text-primary font-serif">
                What happened? Describe the claim situation
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Briefly mention the hospital admission, accident, or overseas event.
              </p>
            </div>
            <textarea
              rows={4}
              required
              value={incidentSummary}
              onChange={(e) => setIncidentSummary(e.target.value)}
              placeholder="e.g. Admitted to Apollo Hospital for sudden acute appendicitis surgery..."
              className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-subtle rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-primary"
            />
          </div>
        )}

        {/* Step 2: Date of Incident */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-text-primary font-serif">
                When did this incident or admission take place?
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Most policies require intimation within 24 to 48 hours of emergency occurrences.
              </p>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                Incident / Admission Date
              </label>
              <input
                type="date"
                value={incidentDate}
                onChange={(e) => setIncidentDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-surface border border-border-subtle rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-primary"
              />
            </div>
          </div>
        )}

        {/* Step 3: Document Checklist */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-text-primary font-serif">
                  Document Checklist ({completedCount} / {docList.length} ready)
                </h3>
                <p className="text-xs text-text-secondary mt-0.5">
                  Mark which documents you currently have prepared:
                </p>
              </div>
              <span className="text-xs font-bold text-teal-dark bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                {progressPercent}% Complete
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-primary transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {docList.map((doc, idx) => {
                const isChecked = !!checkedDocs[doc.name];
                return (
                  <div
                    key={idx}
                    onClick={() => toggleDoc(doc.name)}
                    className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      isChecked
                        ? 'bg-teal-50/50 border-teal-200'
                        : 'bg-white border-border-subtle hover:bg-gray-50'
                    }`}
                  >
                    <button
                      type="button"
                      aria-label={isChecked ? `Mark ${doc.name} as missing` : `Mark ${doc.name} as available`}
                      className="mt-0.5 text-teal-primary"
                    >
                      {isChecked ? (
                        <CheckCircle2 className="w-5 h-5 fill-teal-primary text-white" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                    <div>
                      <p className="text-xs font-semibold text-text-primary">{doc.name}</p>
                      <p className="text-[11px] text-text-secondary">{doc.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 4: Final Summary & Next Steps */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="p-3.5 bg-teal-50/60 border border-teal-200 rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-teal-dark font-semibold text-xs">
                <ClipboardList className="w-4 h-4" />
                <span>Simulated Claim Guidance Summary</span>
              </div>
              <p className="text-xs text-text-primary">
                <span className="font-semibold">Category:</span> {getProductLabel(product)}
              </p>
              <p className="text-xs text-text-primary">
                <span className="font-semibold">Incident:</span> {incidentSummary || 'General claim intimation'}
              </p>
              <p className="text-xs text-text-primary">
                <span className="font-semibold">Incident Date:</span> {incidentDate}
              </p>
              <p className="text-xs text-text-primary">
                <span className="font-semibold">Checklist Status:</span> {completedCount} of {docList.length} documents confirmed ready.
              </p>
            </div>

            <div className="text-xs text-text-secondary space-y-1.5 bg-gray-50 p-3 rounded border border-border-subtle">
              <p className="font-semibold text-text-primary">Recommended Immediate Actions:</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>Notify the hospital/garage desk within 24 hours of admission or incident.</li>
                <li>Obtain signed original discharge summaries and itemized tax invoices.</li>
                <li>Submit complete documentation via your customer dashboard or authorized network center.</li>
              </ul>
            </div>
          </div>
        )}

        {/* Modal Footer Controls */}
        <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
          {step > 1 ? (
            <Button variant="secondary" size="sm" onClick={handleBack} className="flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </Button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <Button variant="primary" size="sm" onClick={handleNext} className="flex items-center gap-1.5">
              Next Step <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          ) : (
            <Button variant="primary" size="sm" onClick={handleFinish}>
              Finish Guidance
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};
