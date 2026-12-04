import React from 'react';
import {
  Frown,
  Smile,
  Pin,
  Calendar,
  BookOpen,
  Sparkles,
  Phone,
  ChevronRight,
} from 'lucide-react';
import { APP_INFO } from '../config';
import {
  ABOUT_JOANNA,
  BLOG_POSTS,
  HOME_START_HERE,
  IMAGES,
  MOOD_OPTIONS,
  SERVICES,
  TESTIMONIALS,
  UPCOMING_EVENTS,
} from '../data/mockData';
import ImageWithFallback from '../components/ui/ImageWithFallback';
import Button from '../components/ui/Button';

/**
 * Home screen matching stitch_the_mindful_mind_app/home/code.html
 * Enriched with compact, zero-clutter website cards from mindfulmindla.com.
 */
export default function HomeScreen({
  clientName,
  moodIndex,
  onChangeMood,
  recommendedItem,
  isRecommendedPinned,
  onTogglePin,
  onOpenPractice,
  onSelectService,
  onOpenCallSheet,
  upcomingSession,
  onNavigate,
}) {
  const activeMood = MOOD_OPTIONS[moodIndex] || MOOD_OPTIONS[3];
  const featuredTestimonial = TESTIMONIALS[2]; // Jeanette Chavez
  const featuredEvent = UPCOMING_EVENTS[1]; // FREE Biweekly Open Studio
  const latestBlog = BLOG_POSTS[0]; // Make Your Self Happy

  return (
    <div className="flex flex-col">
      {/* Sticky Brand Header */}
      <header className="sticky top-0 z-30 bg-surface px-page-margin pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          aria-label="The Mindful Mind — About Joanna Gates"
          className="flex items-center gap-gutter-sm min-h-[40px] rounded-full pr-2 hover:opacity-85 transition-opacity"
        >
          <img
            src={APP_INFO.logo}
            alt="The Mindful Mind logo"
            width={34}
            height={34}
            loading="eager"
            className="w-9 h-9 object-contain shrink-0"
          />
          <span className="font-headline text-title-md text-primary">
            {APP_INFO.shortName}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('services')}
          className="min-h-[40px] rounded-full bg-surface-beige text-primary px-gutter-md py-1.5 font-label text-label-md hover:bg-secondary-tint transition-colors duration-150"
        >
          Services
        </button>
      </header>

      <div className="px-page-margin pt-gutter-sm flex flex-col gap-gutter-lg">
      {/* Greeting */}
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-display-lg-mobile text-primary">
          Hi {clientName}!
        </h1>
      </section>

      {/* Recommended for you */}
      <section className="flex flex-col gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-primary">
          Recommended for you
        </h2>
        <div className="relative rounded-lg overflow-hidden shadow-soft aspect-[16/10] bg-surface-beige">
          <button
            type="button"
            onClick={() => onOpenPractice(recommendedItem)}
            className="w-full h-full block text-left"
          >
            <ImageWithFallback
              src={recommendedItem.image}
              alt={recommendedItem.imageAlt}
              width={640}
              height={400}
              eager
              className="w-full h-full"
            />
            <div
              className="absolute inset-0 flex flex-col justify-end p-gutter-md gap-gutter-xs"
              style={{
                background:
                  'linear-gradient(180deg, rgba(20,32,48,0.12) 0%, rgba(20,32,48,0.82) 55%, rgba(20,32,48,0.94) 100%)',
              }}
            >
              <span className="font-label text-label-md text-on-primary">
                {recommendedItem.duration}
              </span>
              <div className="flex items-end justify-between gap-gutter-sm pr-10">
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-on-primary text-balance">
                    {recommendedItem.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-primary opacity-90">
                    {recommendedItem.excerpt}
                  </p>
                </div>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onTogglePin(recommendedItem)}
            aria-label={
              isRecommendedPinned
                ? `Unpin ${recommendedItem.title}`
                : `Pin ${recommendedItem.title}`
            }
            aria-pressed={isRecommendedPinned}
            className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-black/25 text-on-primary inline-flex items-center justify-center hover:bg-black/40 transition-colors"
          >
            <Pin
              className="w-4 h-4"
              fill={isRecommendedPinned ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>
      </section>

      {/* Quick Actions Row */}
      <section aria-label="Quick actions" className="grid grid-cols-4 gap-gutter-sm">
        <button
          type="button"
          onClick={() => onNavigate('book')}
          className="min-h-[68px] rounded-lg bg-surface-card p-2 shadow-soft flex flex-col items-center justify-center gap-1 hover:bg-surface-beige transition-colors"
        >
          <Calendar className="w-5 h-5 text-primary" aria-hidden="true" />
          <span className="font-label text-label-sm text-primary">Book</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('explore', { exploreFilter: 'Classes' })}
          className="min-h-[68px] rounded-lg bg-surface-card p-2 shadow-soft flex flex-col items-center justify-center gap-1 hover:bg-surface-beige transition-colors"
        >
          <Sparkles className="w-5 h-5 text-primary" aria-hidden="true" />
          <span className="font-label text-label-sm text-primary">Classes</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('explore', { exploreFilter: 'Blogs' })}
          className="min-h-[68px] rounded-lg bg-surface-card p-2 shadow-soft flex flex-col items-center justify-center gap-1 hover:bg-surface-beige transition-colors"
        >
          <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
          <span className="font-label text-label-sm text-primary">Blogs</span>
        </button>

        <button
          type="button"
          onClick={onOpenCallSheet}
          className="min-h-[68px] rounded-lg bg-surface-card p-2 shadow-soft flex flex-col items-center justify-center gap-1 hover:bg-surface-beige transition-colors"
        >
          <Phone className="w-5 h-5 text-primary" aria-hidden="true" />
          <span className="font-label text-label-sm text-primary">Call</span>
        </button>
      </section>

      {/* Mood Slider */}
      <section className="flex flex-col gap-gutter-sm">
        <p className="font-body text-body-md text-on-surface-muted">
          How are you feeling today?
        </p>

        <div className="rounded-lg bg-surface-beige p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <Frown
              className="w-5 h-5 text-primary shrink-0"
              aria-hidden="true"
            />
            <input
              id="mood-slider"
              type="range"
              min={0}
              max={MOOD_OPTIONS.length - 1}
              value={moodIndex}
              onChange={(e) => onChangeMood(Number(e.target.value))}
              aria-label="How are you feeling today"
              className="mindful-slider w-full"
            />
            <Smile
              className="w-5 h-5 text-primary shrink-0"
              aria-hidden="true"
            />
          </div>

          <div
            role="radiogroup"
            aria-label="Current mood"
            className="grid grid-cols-5 text-center gap-gutter-xs"
          >
            {MOOD_OPTIONS.map((mood) => {
              const active = mood.id === moodIndex;
              return (
                <button
                  key={mood.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onChangeMood(mood.id)}
                  className={`min-h-[36px] px-1 py-1 rounded-full font-label text-label-sm transition-colors duration-150 truncate ${
                    active
                      ? 'bg-secondary-tint text-on-secondary-tint'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  {mood.label}
                </button>
              );
            })}
          </div>

          {/* Dynamic Mood Guidance Line */}
          <p
            aria-live="polite"
            className="font-body text-body-sm text-primary text-center pt-1 border-t border-outline/60"
          >
            {activeMood.prompt}
          </p>
        </div>
      </section>

      {/* Start your day */}
      <section className="flex flex-col gap-gutter-sm">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-headline text-headline-md text-primary">
            Start your day
          </h2>
          <span className="font-body text-body-sm text-on-surface-muted italic">
            Dwell in possibility
          </span>
        </div>

        <article className="rounded-lg bg-surface-card p-gutter-md shadow-soft flex items-center gap-gutter-md">
          <ImageWithFallback
            src={IMAGES.counseling}
            alt="Mindfulness counseling and coaching session"
            width={80}
            height={80}
            className="w-20 h-20 rounded-md shrink-0"
          />
          <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-primary truncate">
              {upcomingSession.serviceTitle}
            </h3>
            <p className="font-body text-body-sm text-on-surface-muted tabular-nums">
              {upcomingSession.dateLabel} • {upcomingSession.time}
            </p>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <Button
                variant="primary"
                size="sm"
                onClick={() => onNavigate('book')}
              >
                Join / Reschedule
              </Button>
            </div>
          </div>
        </article>
      </section>

      {/* Meet Joanna Gates Card */}
      <section className="flex flex-col gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-primary">
          Meet Joanna Gates
        </h2>
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="rounded-lg bg-surface-card p-gutter-md shadow-soft flex items-center gap-gutter-md text-left hover:bg-surface-beige transition-colors"
        >
          <ImageWithFallback
            src={IMAGES.joannaPortrait}
            alt="Joanna Gates portrait"
            width={64}
            height={64}
            className="w-16 h-16 rounded-full shrink-0 object-top"
          />
          <div className="flex-1 min-w-0 flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-on-surface-muted">
              {APP_INFO.practitioner.experience} • {APP_INFO.practitioner.location}
            </span>
            <p className="font-body text-body-sm text-on-surface line-clamp-2">
              {ABOUT_JOANNA.role}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
        </button>
      </section>

      {/* The Mindful Mind Experience (6 Services Strip) */}
      <section className="flex flex-col gap-gutter-sm">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-headline text-headline-md text-primary">
            The Mindful Mind Experience
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="min-h-[36px] font-label text-label-md text-primary hover:underline shrink-0"
          >
            See all
          </button>
        </div>

        <div className="flex gap-gutter-sm overflow-x-auto no-scrollbar pb-1 snap-x">
          {SERVICES.map((svc) => (
            <button
              key={svc.id}
              type="button"
              onClick={() => onSelectService(svc)}
              className="snap-start shrink-0 w-40 rounded-lg bg-surface-card overflow-hidden shadow-soft text-left flex flex-col hover:bg-surface-beige transition-colors"
            >
              <ImageWithFallback
                src={svc.image}
                alt={svc.imageAlt}
                width={160}
                height={96}
                className="w-full h-24"
              />
              <div className="p-2.5 flex flex-col gap-1">
                <h3 className="font-title text-label-lg text-primary line-clamp-1">
                  {svc.shortTitle}
                </h3>
                <span className="font-body text-body-sm text-on-surface-muted">
                  {svc.duration}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Testimonial Card */}
      <section className="flex flex-col gap-gutter-sm">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-headline text-headline-md text-primary">
            Client Stories
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('testimonials')}
            className="min-h-[36px] font-label text-label-md text-primary hover:underline shrink-0"
          >
            Read all
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('testimonials')}
          className="rounded-lg bg-surface-card p-gutter-md shadow-soft flex flex-col gap-gutter-sm text-left hover:bg-surface-beige transition-colors"
        >
          <div className="flex items-center justify-between">
            <img
              src={IMAGES.quoteMark}
              alt=""
              width={20}
              height={20}
              loading="lazy"
              className="w-5 h-5 object-contain opacity-85"
            />
            <span className="rounded-full bg-secondary-tint text-on-secondary-tint px-2.5 py-0.5 font-label text-label-sm">
              {featuredTestimonial.service}
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface line-clamp-3 text-pretty">
            {featuredTestimonial.quote}
          </p>
          <span className="font-title text-label-lg text-primary">
            — {featuredTestimonial.name}
          </span>
        </button>
      </section>

      {/* Studio Event & Latest Blog Spotlight */}
      <section className="flex flex-col gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-primary">
          Studio &amp; Journal
        </h2>

        <div className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={() =>
              onOpenPractice({
                ...featuredEvent,
                duration: featuredEvent.badge,
                excerpt: featuredEvent.summary,
                body: featuredEvent.summary,
              })
            }
            className="rounded-lg bg-surface-card p-gutter-md shadow-soft flex items-center gap-gutter-md text-left hover:bg-surface-beige transition-colors"
          >
            <ImageWithFallback
              src={featuredEvent.image}
              alt={featuredEvent.imageAlt}
              width={64}
              height={64}
              className="w-16 h-16 rounded-md shrink-0"
            />
            <div className="flex-1 min-w-0 flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-primary">
                {featuredEvent.badge}
              </span>
              <h3 className="font-title text-title-md text-primary line-clamp-1">
                {featuredEvent.title}
              </h3>
            </div>
            <ChevronRight className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenPractice({
                ...latestBlog,
                duration: `${latestBlog.date} • Joanna Gates`,
                serviceId: 'coaching-counseling',
              })
            }
            className="rounded-lg bg-surface-card p-gutter-md shadow-soft flex items-center gap-gutter-md text-left hover:bg-surface-beige transition-colors"
          >
            <ImageWithFallback
              src={latestBlog.image}
              alt={latestBlog.imageAlt}
              width={64}
              height={64}
              className="w-16 h-16 rounded-md shrink-0"
            />
            <div className="flex-1 min-w-0 flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-on-surface-muted">
                Latest Blog • {latestBlog.date}
              </span>
              <h3 className="font-title text-title-md text-primary line-clamp-1">
                {latestBlog.title}
              </h3>
            </div>
            <ChevronRight className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Start Here — Website Reflective Prompts & Goals */}
      <section className="rounded-lg bg-surface-beige p-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-headline text-headline-md text-primary">
            Start Here
          </h2>
          <span className="font-label text-label-sm text-on-surface-muted">
            {HOME_START_HERE.headline}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {HOME_START_HERE.achieve.map((goal) => (
            <span
              key={goal}
              className="rounded-full bg-surface-card text-primary px-3 py-1 font-label text-label-sm shadow-sm"
            >
              {goal}
            </span>
          ))}
        </div>
      </section>
      </div>
    </div>
  );
}
