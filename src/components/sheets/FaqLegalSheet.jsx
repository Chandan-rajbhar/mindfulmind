import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import BottomSheet from './BottomSheet';
import { FAQS, LEGAL_INFO } from '../../data/mockData';
import { APP_INFO } from '../../config';

/**
 * Sheet showing authentic FAQs, Privacy Policy, and Terms from mindfulmindla.com.
 */
export default function FaqLegalSheet({ open, initialTab = 'faqs', onClose }) {
  const [tab, setTab] = useState(initialTab);
  const [openFaqId, setOpenFaqId] = useState(FAQS[0].id);

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={tab === 'faqs' ? 'Frequently Asked Questions' : 'Privacy & Terms'}
      subtitle={APP_INFO.name}
    >
      <div className="flex flex-col gap-gutter-md">
        <div
          role="tablist"
          aria-label="Information sections"
          className="grid grid-cols-2 rounded-full bg-surface-beige p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'faqs'}
            onClick={() => setTab('faqs')}
            className={`min-h-[40px] rounded-full font-label text-label-md transition-colors ${
              tab === 'faqs'
                ? 'bg-surface-card text-primary shadow-sm'
                : 'text-on-surface-muted'
            }`}
          >
            FAQs
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'legal'}
            onClick={() => setTab('legal')}
            className={`min-h-[40px] rounded-full font-label text-label-md transition-colors ${
              tab === 'legal'
                ? 'bg-surface-card text-primary shadow-sm'
                : 'text-on-surface-muted'
            }`}
          >
            Privacy &amp; Terms
          </button>
        </div>

        {tab === 'faqs' ? (
          <div className="flex flex-col gap-gutter-sm">
            {FAQS.map((faq) => {
              const expanded = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-lg bg-surface-beige overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setOpenFaqId(expanded ? null : faq.id)
                    }
                    className="w-full min-h-[48px] px-gutter-md py-3 flex items-center justify-between gap-gutter-sm text-left"
                  >
                    <span className="font-title text-title-md text-primary">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-primary shrink-0 transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <p className="px-gutter-md pb-gutter-md font-body text-body-md text-on-surface text-pretty">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-md">
            <div className="rounded-lg bg-surface-beige p-gutter-md flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-primary">
                Privacy Policy
              </h3>
              <p className="font-body text-body-md text-on-surface text-pretty">
                {LEGAL_INFO.privacySummary}
              </p>
            </div>
            <div className="rounded-lg bg-surface-beige p-gutter-md flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-primary">
                Terms &amp; Conditions
              </h3>
              <p className="font-body text-body-md text-on-surface text-pretty">
                {LEGAL_INFO.termsSummary}
              </p>
            </div>
          </div>
        )}
      </div>
    </BottomSheet>
  );
}
