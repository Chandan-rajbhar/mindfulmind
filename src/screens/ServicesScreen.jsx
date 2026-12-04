import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { SERVICES, SERVICES_OVERVIEW } from '../data/mockData';
import ImageWithFallback from '../components/ui/ImageWithFallback';
import Button from '../components/ui/Button';

/**
 * Services screen matching stitch_the_mindful_mind_app/services/code.html
 * Uses authentic mindfulmindla.com service titles, copy, and downloaded photos.
 */
export default function ServicesScreen({
  onBack,
  onSelectService,
  onBookService,
}) {
  return (
    <div className="flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-surface px-page-margin pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-display-lg-mobile text-primary">
            Services
          </h1>
          <p className="font-body text-body-md text-on-surface-muted text-balance">
            Compassionate support in Los Angeles &amp; online
          </p>
        </div>
        <Button
          variant="icon"
          aria-label="Back to Home"
          onClick={onBack}
          className="shrink-0"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </Button>
      </header>

      <div className="px-page-margin pt-gutter-sm flex flex-col gap-gutter-md">

      {/* 6 Service Cards */}
      <section className="services-grid" aria-label="Studio services">
        {SERVICES.map((service, index) => (
          <article
            key={service.id}
            className="rounded-lg bg-surface-card overflow-hidden shadow-soft flex flex-col"
          >
            <button
              type="button"
              onClick={() => onSelectService(service)}
              className="w-full text-left block"
            >
              <ImageWithFallback
                src={service.image}
                alt={service.imageAlt}
                width={640}
                height={288}
                eager={index === 0}
                className="w-full h-36"
              />
            </button>
            <div className="p-gutter-md flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="text-left"
              >
                <h2 className="font-headline text-headline-md text-primary hover:underline">
                  {service.title}
                </h2>
              </button>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                {service.summary}
              </p>
              <div className="flex justify-end pt-gutter-xs">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onBookService(service.id)}
                >
                  Book Now
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Website Services Overview & Outcomes */}
      <section className="rounded-lg bg-surface-beige p-gutter-md flex flex-col gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-primary">
          {SERVICES_OVERVIEW.title}
        </h2>
        <p className="font-body text-body-sm text-on-surface-muted text-pretty">
          {SERVICES_OVERVIEW.intro}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-gutter-xs">
          {SERVICES_OVERVIEW.learnTo.map((item) => (
            <span
              key={item}
              className="rounded-full bg-surface-card text-primary px-3 py-1 font-label text-label-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </section>
      </div>
    </div>
  );
}
