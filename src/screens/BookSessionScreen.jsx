import React, { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Video, CheckCircle2, Calendar, ExternalLink } from 'lucide-react';
import { APP_INFO } from '../config';
import { BOOKING_DATES, BOOKING_TIMES, SERVICES } from '../data/mockData';
import Button from '../components/ui/Button';

/**
 * Book a Session screen matching stitch_the_mindful_mind_app/book_a_session/code.html
 */
export default function BookSessionScreen({
  initialServiceId,
  upcomingSession,
  onConfirmBooking,
  onBack,
}) {
  const [selectedServiceId, setSelectedServiceId] = useState(
    initialServiceId || SERVICES[0].id
  );
  const [format, setFormat] = useState(upcomingSession?.format || 'in-person');
  const [selectedDateId, setSelectedDateId] = useState(
    upcomingSession?.dateId || BOOKING_DATES[1].id
  );
  const [selectedTime, setSelectedTime] = useState(
    upcomingSession?.time || BOOKING_TIMES[0]
  );
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceId(initialServiceId);
      setConfirmed(false);
    }
  }, [initialServiceId]);

  const currentService =
    SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];
  const currentDate =
    BOOKING_DATES.find((d) => d.id === selectedDateId) || BOOKING_DATES[0];

  const handleConfirm = () => {
    onConfirmBooking({
      serviceId: currentService.id,
      serviceTitle: currentService.title,
      format,
      dateId: currentDate.id,
      dateLabel: currentDate.label,
      time: selectedTime,
      notes: notes.trim(),
    });
    setConfirmed(true);
  };

  const handleDownloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//The Mindful Mind//Booking//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${currentService.title} — The Mindful Mind`,
      `DESCRIPTION:Session with ${APP_INFO.practitioner.name} (${format === 'in-person' ? APP_INFO.practitioner.address : 'Online'}).`,
      `LOCATION:${format === 'in-person' ? APP_INFO.practitioner.address : 'Online Video Session'}`,
      'DTSTART:20261206T173000Z',
      'DTEND:20261206T183000Z',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'the-mindful-mind-session.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col">
      {/* Sticky Contextual Header */}
      <header className="sticky top-0 z-30 bg-surface px-page-margin pt-gutter-lg pb-gutter-sm flex items-center gap-gutter-sm">
        <Button
          variant="icon"
          aria-label="Back to Services"
          onClick={onBack}
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </Button>
        <div className="flex flex-col">
          <h1 className="font-headline text-display-lg-mobile text-primary">
            Book a Session
          </h1>
          <p className="font-body text-body-sm text-on-surface-muted">
            {APP_INFO.tagline}
          </p>
        </div>
      </header>

      <div className="px-page-margin pt-gutter-sm flex flex-col gap-gutter-md">

      {/* Service Picker */}
      <section className="flex flex-col gap-gutter-sm">
        <label
          htmlFor="service-select"
          className="font-title text-title-md text-primary"
        >
          Choose a service
        </label>
        <select
          id="service-select"
          value={selectedServiceId}
          onChange={(e) => {
            setSelectedServiceId(e.target.value);
            setConfirmed(false);
          }}
          className="w-full min-h-[46px] rounded-lg bg-surface-card border border-outline px-gutter-md py-3 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
        >
          {SERVICES.map((service) => (
            <option key={service.id} value={service.id}>
              {service.title}
            </option>
          ))}
        </select>
      </section>

      {/* In-Person / Online Toggle */}
      <section className="flex flex-col gap-gutter-sm">
        <span className="font-title text-title-md text-primary">
          Session format
        </span>
        <div
          role="tablist"
          aria-label="Session format"
          className="grid grid-cols-2 rounded-full bg-surface-beige p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={format === 'in-person'}
            onClick={() => {
              setFormat('in-person');
              setConfirmed(false);
            }}
            className={`min-h-[40px] inline-flex items-center justify-center gap-gutter-xs rounded-full px-gutter-md py-gutter-sm font-label text-label-md transition-all ${
              format === 'in-person'
                ? 'bg-surface-card text-primary shadow-sm'
                : 'text-on-surface'
            }`}
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>In-Person (LA)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={format === 'online'}
            onClick={() => {
              setFormat('online');
              setConfirmed(false);
            }}
            className={`min-h-[40px] inline-flex items-center justify-center gap-gutter-xs rounded-full px-gutter-md py-gutter-sm font-label text-label-md transition-all ${
              format === 'online'
                ? 'bg-surface-card text-primary shadow-sm'
                : 'text-on-surface'
            }`}
          >
            <Video className="w-4 h-4" aria-hidden="true" />
            <span>Online</span>
          </button>
        </div>
      </section>

      {/* Calendar Date Strip */}
      <section className="flex flex-col gap-gutter-sm">
        <div className="flex items-baseline justify-between">
          <h2 className="font-title text-title-md text-primary">
            December 2026
          </h2>
          <span className="font-body text-body-sm text-on-surface-muted">
            Los Angeles (PST)
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="Available dates"
          className="grid grid-cols-5 gap-gutter-sm"
        >
          {BOOKING_DATES.map((d) => {
            const active = d.id === selectedDateId;
            return (
              <button
                key={d.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setSelectedDateId(d.id);
                  setConfirmed(false);
                }}
                className={`rounded-lg py-gutter-sm flex flex-col items-center gap-gutter-xs shadow-sm transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-card text-on-surface hover:bg-surface-beige'
                }`}
              >
                <span
                  className={`font-label text-label-sm ${
                    active ? 'text-secondary-tint' : 'text-on-surface-muted'
                  }`}
                >
                  {d.day}
                </span>
                <span className="font-title text-title-md tabular-nums">
                  {d.date}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Time Slots */}
      <section className="flex flex-col gap-gutter-sm">
        <span className="font-title text-title-md text-primary">
          Available times
        </span>
        <div
          role="radiogroup"
          aria-label="Available times"
          className="grid grid-cols-2 gap-gutter-sm"
        >
          {BOOKING_TIMES.map((time) => {
            const active = time === selectedTime;
            return (
              <button
                key={time}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setSelectedTime(time);
                  setConfirmed(false);
                }}
                className={`min-h-[42px] rounded-full py-gutter-sm px-gutter-md font-label text-label-md tabular-nums transition-colors ${
                  active
                    ? 'bg-secondary-tint text-on-secondary-tint'
                    : 'bg-surface-card text-on-surface shadow-sm hover:bg-surface-beige'
                }`}
              >
                {time}
              </button>
            );
          })}
        </div>
      </section>

      {/* Notes */}
      <section className="flex flex-col gap-gutter-sm">
        <label
          htmlFor="session-notes"
          className="font-title text-title-md text-primary"
        >
          Notes for Joanna
        </label>
        <textarea
          id="session-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Share what feels present for you today..."
          className="w-full rounded-lg bg-surface-card border border-outline px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none"
        />
      </section>

      {/* Coral Confirm Booking CTA */}
      <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
        <Button
          variant="primary"
          size="lg"
          onClick={handleConfirm}
          className="w-full"
        >
          Confirm Booking
        </Button>

        {confirmed && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-lg bg-secondary-tint/70 border border-outline p-gutter-md flex flex-col gap-gutter-sm"
          >
            <div className="flex items-start gap-2 text-primary">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-body-sm">
                <p className="font-title text-title-md text-primary">
                  Your session request is ready
                </p>
                <p className="text-on-surface mt-0.5">
                  {currentService.title} • {currentDate.label} at {selectedTime} (
                  {format === 'in-person' ? 'Los Angeles' : 'Online'})
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="min-h-[38px] inline-flex items-center gap-1.5 rounded-full bg-surface-card text-primary px-3 py-1.5 font-label text-label-sm shadow-sm hover:bg-surface-beige"
              >
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add to Calendar</span>
              </button>
              <a
                href={APP_INFO.practitioner.setmoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary px-3 py-1.5 font-label text-label-sm shadow-sm hover:opacity-95"
              >
                <span>Open Setmore</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
