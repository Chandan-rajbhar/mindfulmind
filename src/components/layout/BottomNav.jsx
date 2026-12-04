import React from 'react';
import { Home, Search, Plus, Pin, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', shortLabel: 'Home', Icon: Home },
  { id: 'explore', label: 'Explore and Learn', shortLabel: 'Explore', Icon: Search },
  { id: 'book', label: 'Book a Session', shortLabel: 'Book', Icon: Plus },
  { id: 'pins', label: 'Pins Board', shortLabel: 'Pins', Icon: Pin },
  { id: 'journey', label: 'My Journey', shortLabel: 'Journey', Icon: User },
];

/**
 * 5-icon bottom navigation matching Stitch design.
 * Selected tab expands cleanly into a pill showing its icon and name.
 * Positioned absolutely inside #app-shell (z-40) with safe-area bottom inset.
 */
export default function BottomNav({ activeTab, onNavigate, hidden = false }) {
  return (
    <nav
      aria-label="Primary navigation"
      style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}
      className={`absolute bottom-0 left-0 right-0 z-40 bg-surface-beige border-t border-outline px-gutter-md pt-3 transition-all duration-200 ease-out ${
        hidden
          ? 'translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <ul className="flex items-center justify-between max-w-md mx-auto">
        {NAV_ITEMS.map(({ id, label, shortLabel, Icon }) => {
          const isActive = activeTab === id;
          return (
            <li key={id}>
              <button
                type="button"
                aria-label={label}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(id)}
                className={`flex items-center justify-center h-11 rounded-full transition-all duration-150 ease-out ${
                  isActive
                    ? 'bg-surface-card text-accent px-3.5 gap-1.5 shadow-sm'
                    : 'w-11 text-primary hover:text-accent'
                }`}
              >
                <Icon
                  className={isActive ? 'w-5 h-5 shrink-0' : 'w-6 h-6 shrink-0'}
                  strokeWidth={isActive ? 2.4 : 1.9}
                  aria-hidden="true"
                />
                {isActive && (
                  <span className="font-label text-label-md whitespace-nowrap">
                    {shortLabel}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
