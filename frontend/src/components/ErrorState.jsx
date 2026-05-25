import React from 'react';
import { AlertCircle } from 'lucide-react';

// Reusable error panel with an optional retry action.
export default function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-md border border-red-200 bg-red-50 p-5 text-red-800">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 shrink-0" size={20} />
        <div>
          <p className="font-semibold">Something went wrong</p>
          <p className="mt-1 text-sm">{message}</p>
          {onRetry && (
            <button type="button" className="btn-secondary mt-4" onClick={onRetry}>
              Try again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
