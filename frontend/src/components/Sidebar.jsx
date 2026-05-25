import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, UserPlus, Users, X } from 'lucide-react';

// Central nav config keeps sidebar links easy to add or remove.
const navItems = [
  { label: 'Employees', href: '/employees', icon: Users },
  { label: 'Add Employee', href: '/employees/new', icon: UserPlus }
];

// The same sidebar content is reused for desktop and mobile drawers.
function SidebarContent({ onClose }) {
  return (
    <div className="flex h-full flex-col bg-slate-950 text-white">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-500">
            <LayoutDashboard size={20} />
          </div>
          <div>
            <p className="text-base font-semibold">EMS</p>
            <p className="text-xs text-slate-400">People operations</p>
          </div>
        </div>
        <button
          type="button"
          className="icon-btn border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white lg:hidden"
          onClick={onClose}
          aria-label="Close navigation"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            // NavLink gives us the active route state for styling the current page.
            <NavLink
              key={item.href}
              to={item.href}
              onClick={onClose}
              className={({ isActive }) =>
                [
                  'flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition',
                  isActive
                    ? 'bg-white text-slate-950'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                ].join(' ')
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-5 text-xs leading-5 text-slate-400">
        Connected to API at <span className="text-slate-200">localhost:8080</span>
      </div>
    </div>
  );
}

// Desktop sidebar is fixed. Mobile sidebar appears as an overlay drawer.
export default function Sidebar({ open, onClose }) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 lg:block">
        <SidebarContent onClose={onClose} />
      </aside>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/50"
            onClick={onClose}
            aria-label="Close navigation overlay"
          />
          <aside className="relative h-full w-72 max-w-[85vw] shadow-2xl">
            <SidebarContent onClose={onClose} />
          </aside>
        </div>
      )}
    </>
  );
}
