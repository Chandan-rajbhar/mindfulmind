import React, { useState } from 'react';
import BottomSheet from './BottomSheet';
import Button from '../ui/Button';

/**
 * Sheet to add a personal reflection on the Pins Board -> Journal Board.
 */
export default function JournalEntrySheet({
  open,
  timeframe,
  onSave,
  onClose,
}) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!body.trim()) return;
    onSave({
      timeframe,
      title: title.trim() || `${timeframe} Reflection`,
      body: body.trim(),
    });
    setTitle('');
    setBody('');
    onClose();
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="New Journal Reflection"
      subtitle={`Adding to ${timeframe}`}
      footer={
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={!body.trim()}
          className="w-full"
        >
          Save Reflection
        </Button>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="journal-title"
            className="font-title text-title-md text-primary"
          >
            Title
          </label>
          <input
            id="journal-title"
            type="text"
            placeholder="Morning Intention"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg bg-surface-card border border-outline px-gutter-md py-2.5 font-body text-body-md text-on-surface"
          />
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="journal-body"
            className="font-title text-title-md text-primary"
          >
            Reflection
          </label>
          <textarea
            id="journal-body"
            rows={4}
            placeholder="Write what feels present for you today..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full rounded-lg bg-surface-card border border-outline px-gutter-md py-2.5 font-body text-body-md text-on-surface"
          />
        </div>
      </form>
    </BottomSheet>
  );
}
