import React, { useState, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import BottomSheet from './BottomSheet';
import Button from '../ui/Button';
import { APP_INFO } from '../../config';

/**
 * Preferences sheet opened from the tune button on My Journey.
 */
export default function SettingsSheet({
  open,
  onClose,
  clientName,
  onUpdateName,
  remindersEnabled,
  onToggleReminders,
  onResetDemo,
  onNavigateAbout,
  onOpenFaqs,
}) {
  const [draftName, setDraftName] = useState(clientName);

  useEffect(() => {
    setDraftName(clientName);
  }, [clientName, open]);

  const handleSave = () => {
    const trimmed = draftName.trim();
    if (trimmed) {
      onUpdateName(trimmed);
    }
    onClose();
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Preferences"
      subtitle={APP_INFO.name}
      footer={
        <Button variant="navy" onClick={handleSave} className="w-full">
          Save Preferences
        </Button>
      }
    >
      <div className="flex flex-col gap-gutter-lg">
        {/* Client Name */}
        <div className="flex flex-col gap-gutter-sm">
          <label
            htmlFor="client-name-input"
            className="font-title text-title-md text-primary"
          >
            Your name
          </label>
          <input
            id="client-name-input"
            type="text"
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            maxLength={24}
            className="w-full rounded-lg bg-surface-card border border-outline px-gutter-md py-2.5 font-body text-body-md text-on-surface"
          />
        </div>

        {/* Session Reminders */}
        <div className="flex items-center justify-between gap-gutter-md rounded-lg bg-surface-beige p-gutter-md">
          <div>
            <p className="font-title text-title-md text-primary">Session reminders</p>
            <p className="font-body text-body-sm text-on-surface-muted">
              Gentle prompts before your scheduled session
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={remindersEnabled}
            aria-label="Toggle session reminders"
            onClick={onToggleReminders}
            className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
              remindersEnabled ? 'bg-primary' : 'bg-outline'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-surface-card shadow transition-transform ${
                remindersEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Studio Link & Reset */}
        <div className="flex flex-col gap-gutter-sm">
          <Button
            variant="beige"
            onClick={() => {
              onClose();
              onNavigateAbout();
            }}
            className="w-full"
          >
            About Joanna Gates
          </Button>
          <Button
            variant="beige"
            onClick={() => {
              onClose();
              onOpenFaqs();
            }}
            className="w-full"
          >
            FAQs, Privacy &amp; Terms
          </Button>
          <button
            type="button"
            onClick={() => {
              onResetDemo();
              onClose();
            }}
            className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-full text-on-surface-muted hover:text-primary font-label text-label-md"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset demo data</span>
          </button>
        </div>

        {/* Gentle crisis line */}
        <p className="font-body text-body-sm text-on-surface-muted text-center border-t border-outline pt-gutter-sm">
          If you are in crisis, call or text 988 (US) for free, confidential support.
        </p>
      </div>
    </BottomSheet>
  );
}
