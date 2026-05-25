import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Simple pagination footer for the employee list table.
export default function Pagination({ page, limit, total, onPageChange }) {
  // Always keep at least one page so the UI never displays "Page 1 of 0".
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-500">
        Showing <span className="font-medium text-slate-800">{start}</span> to{' '}
        <span className="font-medium text-slate-800">{end}</span> of{' '}
        <span className="font-medium text-slate-800">{total}</span> employees
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="icon-btn"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="min-w-24 text-center text-sm font-medium text-slate-700">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          className="icon-btn"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
