import React, { useMemo, useState } from 'react';
import { Pin, Plus } from 'lucide-react';
import ImageWithFallback from '../components/ui/ImageWithFallback';
import Chip from '../components/ui/Chip';

const JOURNAL_TABS = ['Today', 'Weeks', 'Months', 'Years'];

/**
 * Pins Board screen matching stitch_the_mindful_mind_app/pins_board/code.html
 */
export default function PinsBoardScreen({
  pins,
  journalEntries,
  onOpenNewJournal,
  onNavigate,
}) {
  const [collection, setCollection] = useState('Saved');
  const [activeTab, setActiveTab] = useState('Today');

  const visiblePins = useMemo(() => {
    if (collection === 'Saved') return pins;
    return pins.filter((p) => p.source === 'Created');
  }, [pins, collection]);

  const entriesForTab = journalEntries[activeTab] || [];

  return (
    <div className="flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-surface px-page-margin pt-gutter-lg pb-gutter-sm flex items-start justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-display-lg-mobile text-primary text-balance">
            Welcome to your pins board!
          </h1>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            Let&apos;s explore all that amazing and meaningful content you have been pinning around.
          </p>
        </div>
        <Pin
          className="w-5 h-5 text-primary mt-1 shrink-0"
          fill="currentColor"
          aria-hidden="true"
        />
      </header>

      <div className="px-page-margin pt-gutter-sm flex flex-col gap-gutter-md">

      {/* Chips: Saved / Created */}
      <div
        className="flex items-center gap-gutter-sm"
        role="group"
        aria-label="Pin collections"
      >
        <Chip
          label="Saved"
          active={collection === 'Saved'}
          onClick={() => setCollection('Saved')}
        />
        <Chip
          label="Created"
          active={collection === 'Created'}
          onClick={() => setCollection('Created')}
        />
      </div>

      {/* All Pins with count */}
      <section className="flex flex-col gap-gutter-sm">
        <div className="flex items-baseline justify-between">
          <h2 className="font-title text-title-lg text-primary">All Pins</h2>
          <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
            {visiblePins.length} {visiblePins.length === 1 ? 'Pin' : 'Pins'}
          </span>
        </div>

        {visiblePins.length === 0 ? (
          <div className="rounded-lg bg-surface-card p-gutter-md shadow-soft text-center flex flex-col items-center gap-2">
            <p className="font-body text-body-md text-on-surface-muted">
              No created pins yet. Save practices from Explore &amp; Learn or add a reflection below.
            </p>
          </div>
        ) : (
          <div className="pins-grid">
            {visiblePins.map((pin) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => onNavigate(pin.targetScreen || 'explore')}
                className="relative rounded-lg overflow-hidden shadow-soft aspect-[4/4.5] bg-surface-beige text-left group"
              >
                <ImageWithFallback
                  src={pin.image}
                  alt={pin.imageAlt}
                  width={320}
                  height={360}
                  className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div
                  className="absolute inset-0 flex flex-col justify-end p-gutter-sm"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(31,58,95,0.05) 35%, rgba(20,32,48,0.84) 100%)',
                  }}
                >
                  <span className="font-label text-label-md text-on-primary">
                    {pin.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Journal Board with Tabs */}
      <section className="flex flex-col gap-gutter-sm pt-gutter-xs">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-headline-md text-primary">
            Journal Board
          </h2>
          <button
            type="button"
            onClick={() => onOpenNewJournal(activeTab)}
            className="min-h-[36px] inline-flex items-center gap-1 rounded-full bg-surface-beige text-primary px-3 py-1 font-label text-label-sm hover:bg-secondary-tint transition-colors"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add</span>
          </button>
        </div>

        <div className="w-full">
          <div
            role="tablist"
            aria-label="Journal Board timeframes"
            className="flex items-center justify-between border-b border-outline"
          >
            {JOURNAL_TABS.map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-[40px] pb-gutter-sm px-1 border-b-2 font-label text-label-lg transition-colors ${
                    selected
                      ? 'border-primary text-primary'
                      : 'border-transparent text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="pt-gutter-md flex flex-col gap-gutter-sm">
            {entriesForTab.map((entry) => (
              <article
                key={entry.id}
                className="rounded-lg bg-surface-card p-gutter-md shadow-soft flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-primary">
                    {entry.title}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-muted tabular-nums">
                    {entry.time}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {entry.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
