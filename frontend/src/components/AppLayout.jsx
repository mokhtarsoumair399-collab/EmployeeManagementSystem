import React from 'react';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';

// Shared application shell: sidebar navigation plus the page outlet.
export default function AppLayout() {
  // Mobile sidebar visibility is local layout state.
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-72">
        {/* Header remains visible while scrolling and contains the mobile menu trigger. */}
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              className="icon-btn lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={18} />
            </button>
            <div>
              <p className="text-sm font-medium text-slate-500">Employee Management</p>
              <h1 className="text-lg font-semibold text-slate-950">Workspace</h1>
            </div>
          </div>
        </header>
        <main>
          {/* Outlet renders the currently matched child route from App.jsx. */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
