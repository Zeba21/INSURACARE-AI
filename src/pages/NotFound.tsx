import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex items-center justify-center py-20 px-4 text-center">
      <div className="max-w-md w-full bg-surface border border-border-subtle rounded-2xl p-8 shadow-xs space-y-4">
        <div className="w-16 h-16 rounded-full bg-amber-light text-amber-800 mx-auto flex items-center justify-center">
          <ShieldAlert className="w-8 h-8 text-amber-accent" />
        </div>
        <h1 className="text-3xl font-bold font-serif text-text-primary">
          Page Not Found (404)
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
          The requested insurance page or assistant resource does not exist. Please navigate back to your dashboard or landing page.
        </p>
        <div className="pt-2 flex justify-center">
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to InsuraCare AI Home</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
