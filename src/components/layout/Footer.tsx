import React from 'react';
import { Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface border-t border-border-subtle mt-auto py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-teal-primary text-white flex items-center justify-center">
              <Shield className="w-4 h-4" />
            </div>
            <span className="font-serif font-bold text-lg text-teal-dark">InsuraCare AI</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-text-secondary font-medium">
            <Link to="/home" className="hover:text-teal-primary transition-colors">Dashboard</Link>
            <Link to="/policies" className="hover:text-teal-primary transition-colors">Policies</Link>
            <Link to="/claims" className="hover:text-teal-primary transition-colors">Claims</Link>
            <Link to="/assistant/health" className="hover:text-teal-primary transition-colors">Call Customer Care</Link>
            <Link to="/settings" className="hover:text-teal-primary transition-colors">Settings</Link>
          </div>
        </div>

        <div className="border-t border-border-subtle pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-text-secondary">
          <p className="text-center md:text-left">
            <strong>Important Legal Disclaimer:</strong> Simulated insurance company. Demonstration prototype only. No real insurance products are sold.
          </p>
          <p className="text-center md:text-right text-[11px]">
            &copy; {new Date().getFullYear()} InsuraCare AI Architecture Demo. All data & policies are fictional.
          </p>
        </div>
      </div>
    </footer>
  );
};
