import React from 'react';
import { ArrowLeft, Phone } from 'lucide-react';
import { APP_INFO } from '../config';
import { ABOUT_JOANNA, IMAGES } from '../data/mockData';
import ImageWithFallback from '../components/ui/ImageWithFallback';
import Button from '../components/ui/Button';

/**
 * About Joanna Gates screen matching stitch_the_mindful_mind_app/about_joanna_gates/code.html
 */
export default function AboutJoannaScreen({
  onBack,
  onOpenCallSheet,
  onNavigateTestimonials,
  onOpenFaqs,
}) {
  return (
    <div className="flex flex-col">
      {/* Sticky Contextual Header */}
      <header className="sticky top-0 z-30 bg-surface px-page-margin pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <Button
          variant="icon"
          aria-label="Back"
          onClick={onBack}
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </Button>

        <div className="flex items-center gap-gutter-xs">
          <img
            src={APP_INFO.logo}
            alt="The Mindful Mind logo"
            width={28}
            height={28}
            className="w-7 h-7 object-contain"
          />
          <span className="font-headline text-title-md text-primary">
            {APP_INFO.shortName}
          </span>
        </div>
      </header>

      <div className="px-page-margin pt-gutter-sm flex flex-col gap-gutter-lg">

      {/* Portrait & Role */}
      <section className="flex flex-col items-center text-center gap-gutter-md">
        <div className="w-36 h-36 rounded-full overflow-hidden shadow-soft border-4 border-surface-card bg-surface-beige">
          <ImageWithFallback
            src={IMAGES.joannaPortrait}
            alt="Joanna Gates portrait"
            width={144}
            height={144}
            eager
            className="w-full h-full object-top"
          />
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-display-lg-mobile text-primary">
            {ABOUT_JOANNA.name}
          </h1>
          <p className="font-body text-body-md text-on-surface-muted text-balance">
            {ABOUT_JOANNA.role}
          </p>
        </div>
      </section>

      {/* Bio Card */}
      <section className="rounded-lg bg-surface-card p-gutter-lg shadow-soft flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="rounded-full bg-secondary-tint text-on-secondary-tint px-gutter-md py-1 font-label text-label-md">
            {APP_INFO.practitioner.experience}
          </span>
          <span className="rounded-full bg-surface-beige text-on-surface px-gutter-md py-1 font-label text-label-md">
            {APP_INFO.practitioner.location}
          </span>
        </div>

        {ABOUT_JOANNA.paragraphs.map((paragraph, idx) => (
          <p
            key={idx}
            className="font-body text-body-md text-on-surface text-pretty"
          >
            {paragraph}
          </p>
        ))}

        <p className="font-headline text-body-md text-primary italic">
          &ldquo;{ABOUT_JOANNA.quote}&rdquo;
        </p>
      </section>

      {/* Call CTA & Testimonials Link */}
      <section className="flex flex-col gap-gutter-sm">
        <Button
          variant="navy"
          size="lg"
          onClick={onOpenCallSheet}
          className="w-full"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span className="tabular-nums">
            Call {APP_INFO.practitioner.phone}
          </span>
        </Button>

        <Button
          variant="beige"
          size="lg"
          onClick={onNavigateTestimonials}
          className="w-full"
        >
          Read Client Testimonials
        </Button>

        <Button
          variant="secondary"
          size="lg"
          onClick={onOpenFaqs}
          className="w-full"
        >
          Frequently Asked Questions
        </Button>

        <p className="font-body text-body-sm text-on-surface-muted text-center pt-gutter-xs">
          {APP_INFO.practitioner.address} • {APP_INFO.practitioner.email}
        </p>
      </section>
      </div>
    </div>
  );
}
