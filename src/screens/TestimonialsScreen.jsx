import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { TESTIMONIALS, IMAGES } from '../data/mockData';
import { APP_INFO } from '../config';
import Button from '../components/ui/Button';

/**
 * Testimonials screen matching stitch_the_mindful_mind_app/testimonials/code.html
 */
export default function TestimonialsScreen({ onBack, onBookSession }) {
  return (
    <div className="flex flex-col">
      {/* Sticky Contextual Header */}
      <header className="sticky top-0 z-30 bg-surface px-page-margin pt-gutter-lg pb-gutter-sm flex items-center gap-gutter-sm">
        <Button
          variant="icon"
          aria-label="Back to About Joanna Gates"
          onClick={onBack}
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </Button>
        <div className="flex flex-col">
          <h1 className="font-headline text-display-lg-mobile text-primary">
            Testimonials
          </h1>
          <p className="font-body text-body-sm text-on-surface-muted">
            Reflections from our community
          </p>
        </div>
      </header>

      <div className="px-page-margin pt-gutter-sm flex flex-col gap-gutter-lg">

      {/* Horizontal Scrollable Quote Cards */}
      <section
        aria-label="Client testimonials"
        className="flex gap-gutter-md overflow-x-auto no-scrollbar pb-gutter-sm snap-x snap-mandatory"
      >
        {TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            className="snap-center shrink-0 w-72 rounded-lg bg-surface-card p-gutter-lg shadow-soft flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span
                  className="font-headline text-display-lg text-primary leading-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <img
                  src={IMAGES.quoteMark}
                  alt=""
                  width={22}
                  height={22}
                  loading="lazy"
                  className="w-5 h-5 object-contain opacity-80"
                />
              </div>
              <p className="font-body text-body-md text-on-surface text-pretty">
                {item.quote}
              </p>
            </div>
            <footer className="flex items-center justify-between gap-2 border-t border-outline pt-gutter-sm">
              <div className="min-w-0">
                <span className="font-title text-title-md text-primary block truncate">
                  {item.name}
                </span>
                {item.role && (
                  <span className="font-body text-body-sm text-on-surface-muted block truncate">
                    {item.role}
                  </span>
                )}
              </div>
              <span className="shrink-0 rounded-full bg-secondary-tint text-on-secondary-tint px-gutter-sm py-0.5 font-label text-label-sm">
                {item.service}
              </span>
            </footer>
          </article>
        ))}
      </section>

      {/* Encouraging Invite Card */}
      <section className="rounded-lg bg-surface-beige p-gutter-lg flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-primary">
          Begin your own practice
        </h2>
        <p className="font-body text-body-md text-on-surface text-pretty">
          {APP_INFO.tagline}. Explore a 1:1 session or expressive-arts workshop with Joanna in Los Angeles or online.
        </p>
        <Button
          variant="primary"
          size="lg"
          onClick={onBookSession}
          className="w-full"
        >
          Book a Session
        </Button>
      </section>
      </div>
    </div>
  );
}
