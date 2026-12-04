import React, { useEffect, useMemo, useState } from 'react';
import { Search, Pin, X } from 'lucide-react';
import {
  BLOG_POSTS,
  CLASSES_LIST,
  EXPLORE_FILTERS,
  EXPLORE_ITEMS,
  UPCOMING_EVENTS,
} from '../data/mockData';
import ImageWithFallback from '../components/ui/ImageWithFallback';
import Chip from '../components/ui/Chip';

/**
 * Explore & Learn screen matching stitch_the_mindful_mind_app/explore_learn/code.html
 * Includes full website content: Guided practices, Classes, Calendar & Events, and Blogs.
 */
export default function ExploreLearnScreen({
  initialFilter = 'For you',
  pinnedIds,
  onTogglePin,
  onOpenPractice,
  onNavigate,
}) {
  const [selectedFilter, setSelectedFilter] = useState(initialFilter);

  useEffect(() => {
    setSelectedFilter(initialFilter || 'For you');
  }, [initialFilter]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const filteredPractices = useMemo(() => {
    if (
      selectedFilter === 'Classes' ||
      selectedFilter === 'Events' ||
      selectedFilter === 'Blogs'
    ) {
      return [];
    }
    return EXPLORE_ITEMS.filter((item) => {
      const matchesFilter =
        selectedFilter === 'For you' || item.tags.includes(selectedFilter);
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.duration.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [selectedFilter, q]);

  const filteredClasses = useMemo(() => {
    if (
      selectedFilter !== 'For you' &&
      selectedFilter !== 'Classes' &&
      selectedFilter !== 'YogART'
    ) {
      return [];
    }
    return CLASSES_LIST.filter((c) => {
      const matchesYogart =
        selectedFilter !== 'YogART' || c.title.toLowerCase().includes('yogart');
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q);
      return matchesYogart && matchesQuery;
    });
  }, [selectedFilter, q]);

  const filteredEvents = useMemo(() => {
    if (selectedFilter !== 'For you' && selectedFilter !== 'Events') return [];
    return UPCOMING_EVENTS.filter(
      (ev) =>
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.summary.toLowerCase().includes(q)
    );
  }, [selectedFilter, q]);

  const filteredBlogs = useMemo(() => {
    if (
      selectedFilter !== 'For you' &&
      selectedFilter !== 'Blogs' &&
      selectedFilter !== 'Meditation'
    ) {
      return [];
    }
    return BLOG_POSTS.filter((post) => {
      const matchesMeditation =
        selectedFilter !== 'Meditation' ||
        post.title.toLowerCase().includes('meditation') ||
        post.title.toLowerCase().includes('dwell');
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q);
      return matchesMeditation && matchesQuery;
    });
  }, [selectedFilter, q]);

  const nothingMatched =
    filteredPractices.length === 0 &&
    filteredClasses.length === 0 &&
    filteredEvents.length === 0 &&
    filteredBlogs.length === 0;

  return (
    <div className="flex flex-col">
      {/* Sticky Header with Search icon top right */}
      <header className="sticky top-0 z-30 bg-surface px-page-margin pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <h1 className="font-headline text-display-lg-mobile text-primary">
          Explore &amp; Learn
        </h1>
        <button
          type="button"
          aria-label={searchOpen ? 'Close search' : 'Search practices'}
          aria-expanded={searchOpen}
          onClick={() => {
            setSearchOpen((prev) => !prev);
            if (searchOpen) setQuery('');
          }}
          className="inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-surface-card text-primary shadow-soft hover:bg-surface-beige transition-colors duration-150"
        >
          {searchOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Search className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </header>

      <div className="px-page-margin pt-gutter-sm flex flex-col gap-gutter-md">

      {/* Optional inline search input */}
      {searchOpen && (
        <div className="flex items-center gap-2 rounded-full bg-surface-card border border-outline px-4 py-2 shadow-sm">
          <Search
            className="w-4 h-4 text-on-surface-muted shrink-0"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search practices, classes, events, blogs..."
            aria-label="Search practices, classes, events, and blogs"
            className="w-full bg-transparent text-body-md text-on-surface placeholder:text-on-surface-muted focus:outline-none"
          />
        </div>
      )}

      {/* Filter Chips */}
      <div
        className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar pb-gutter-xs"
        role="group"
        aria-label="Practice categories"
      >
        {EXPLORE_FILTERS.map((filter) => (
          <Chip
            key={filter}
            label={filter}
            active={selectedFilter === filter}
            onClick={() => setSelectedFilter(filter)}
          />
        ))}
      </div>

      {nothingMatched ? (
        <div className="rounded-lg bg-surface-card p-gutter-lg text-center shadow-soft flex flex-col items-center gap-gutter-sm">
          <p className="font-body text-body-md text-on-surface-muted">
            No items matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedFilter('For you');
            }}
            className="min-h-[40px] rounded-full bg-surface-beige text-primary px-gutter-md py-1.5 font-label text-label-md"
          >
            Show all content
          </button>
        </div>
      ) : (
        <>
          {/* Guided Practices (2 cards per row) */}
          {filteredPractices.length > 0 && (
            <section className="grid grid-cols-2 gap-gutter-sm">
              {filteredPractices.map((card, idx) => (
                <article
                  key={card.id}
                  className="relative rounded-lg overflow-hidden shadow-soft aspect-[4/4.6] bg-surface-beige"
                >
                  <button
                    type="button"
                    onClick={() =>
                      card.id === 'expressive-arts-mindfulness'
                        ? onNavigate('services')
                        : onOpenPractice(card)
                    }
                    className="w-full h-full block text-left"
                  >
                    <ImageWithFallback
                      src={card.image}
                      alt={card.imageAlt}
                      width={320}
                      height={368}
                      eager={idx < 2}
                      className="w-full h-full"
                    />
                    <div
                      className="absolute inset-0 flex flex-col justify-end p-3 gap-1"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(20,32,48,0.08) 25%, rgba(20,32,48,0.88) 100%)',
                      }}
                    >
                      <span className="font-label text-label-sm text-on-primary opacity-90">
                        {card.duration}
                      </span>
                      <h2 className="font-headline text-title-md text-on-primary text-balance pr-7">
                        {card.title}
                      </h2>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onTogglePin(card)}
                    aria-label={`Pin ${card.title}`}
                    aria-pressed={pinnedIds.includes(card.id)}
                    className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-black/30 text-on-primary inline-flex items-center justify-center hover:bg-black/45 transition-colors"
                  >
                    <Pin
                      className="w-4 h-4"
                      fill={pinnedIds.includes(card.id) ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  </button>
                </article>
              ))}
            </section>
          )}

          {/* Transformative Classes (/classes) */}
          {filteredClasses.length > 0 && (
            <section className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-headline text-headline-md text-primary">
                  Transformative Classes
                </h2>
                <span className="font-body text-body-sm text-on-surface-muted shrink-0">
                  Experiential
                </span>
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm">
                {filteredClasses.map((cls) => (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() =>
                      onOpenPractice({
                        ...cls,
                        duration: cls.subtitle,
                        excerpt: cls.summary,
                      })
                    }
                    className="rounded-lg bg-surface-card overflow-hidden shadow-soft flex flex-col text-left hover:bg-surface-beige transition-colors"
                  >
                    <ImageWithFallback
                      src={cls.image}
                      alt={cls.imageAlt}
                      width={320}
                      height={192}
                      className="w-full h-24"
                    />
                    <div className="p-3 flex flex-col gap-1 flex-1">
                      <h3 className="font-title text-label-lg text-primary line-clamp-2">
                        {cls.title}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-muted line-clamp-2">
                        {cls.summary}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Calendar & Events (/calender-and-events) */}
          {filteredEvents.length > 0 && (
            <section className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <h2 className="font-headline text-headline-md text-primary">
                Calendar &amp; Events
              </h2>
              <div className="grid grid-cols-2 gap-gutter-sm">
                {filteredEvents.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() =>
                      onOpenPractice({
                        ...ev,
                        duration: ev.badge,
                        excerpt: ev.summary,
                        body: ev.summary,
                      })
                    }
                    className="rounded-lg bg-surface-card overflow-hidden shadow-soft flex flex-col text-left hover:bg-surface-beige transition-colors"
                  >
                    <ImageWithFallback
                      src={ev.image}
                      alt={ev.imageAlt}
                      width={320}
                      height={192}
                      className="w-full h-24"
                    />
                    <div className="p-3 flex flex-col gap-1 flex-1">
                      <span className="self-start rounded-full bg-secondary-tint text-on-secondary-tint px-2 py-0.5 font-label text-label-sm">
                        {ev.badge}
                      </span>
                      <h3 className="font-title text-label-lg text-primary line-clamp-2">
                        {ev.title}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-muted line-clamp-2">
                        {ev.summary}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Blogs from Joanna Gates (/blogs) */}
          {filteredBlogs.length > 0 && (
            <section className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-headline text-headline-md text-primary">
                  Journal &amp; Blogs
                </h2>
                <span className="font-body text-body-sm text-on-surface-muted tabular-nums shrink-0">
                  {filteredBlogs.length} Articles
                </span>
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm">
                {filteredBlogs.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() =>
                      onOpenPractice({
                        ...post,
                        duration: `${post.date} • Joanna Gates`,
                        serviceId: 'coaching-counseling',
                      })
                    }
                    className="rounded-lg bg-surface-card overflow-hidden shadow-soft flex flex-col text-left hover:bg-surface-beige transition-colors"
                  >
                    <ImageWithFallback
                      src={post.image}
                      alt={post.imageAlt}
                      width={320}
                      height={192}
                      className="w-full h-24"
                    />
                    <div className="p-3 flex flex-col gap-1 flex-1">
                      <span className="font-label text-label-sm text-on-surface-muted">
                        {post.date}
                      </span>
                      <h3 className="font-title text-label-lg text-primary line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-muted line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </>
      )}
      </div>
    </div>
  );
}
