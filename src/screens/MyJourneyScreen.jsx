import React, { useEffect, useState } from 'react';
import {
  SlidersHorizontal,
  Sparkles,
  MessageSquareHeart,
  User,
  Mail,
  Phone,
  MapPin,
  Pencil,
  Check,
  LogOut,
  LogIn,
} from 'lucide-react';
import { APP_INFO } from '../config';
import { IMAGES } from '../data/mockData';
import ImageWithFallback from '../components/ui/ImageWithFallback';
import Button from '../components/ui/Button';

const EMOTION_TAGS = ['happy', 'calm', 'anxious'];

/**
 * My Journey / Account screen matching stitch_the_mindful_mind_app/my_journey/code.html
 * Includes editable customer profile details and sign out / sign in actions.
 */
export default function MyJourneyScreen({
  clientName,
  clientEmail,
  clientPhone,
  clientLocation,
  clientFocus,
  signedIn,
  streakDays,
  activeEmotion,
  onSelectEmotion,
  onUpdateProfile,
  onSignOut,
  onSignIn,
  onOpenSettings,
  onNavigate,
}) {
  const [editingProfile, setEditingProfile] = useState(false);
  const [draft, setDraft] = useState({
    clientName,
    clientEmail,
    clientPhone,
    clientLocation,
    clientFocus,
  });

  const [loginName, setLoginName] = useState(clientName);
  const [loginEmail, setLoginEmail] = useState(clientEmail);

  useEffect(() => {
    setDraft({
      clientName,
      clientEmail,
      clientPhone,
      clientLocation,
      clientFocus,
    });
    setLoginName(clientName);
    setLoginEmail(clientEmail);
  }, [clientName, clientEmail, clientPhone, clientLocation, clientFocus]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateProfile({
      clientName: draft.clientName.trim() || clientName,
      clientEmail: draft.clientEmail.trim() || clientEmail,
      clientPhone: draft.clientPhone.trim() || clientPhone,
      clientLocation: draft.clientLocation.trim() || clientLocation,
      clientFocus: draft.clientFocus.trim() || clientFocus,
    });
    setEditingProfile(false);
  };

  if (!signedIn) {
    return (
      <div className="flex flex-col">
        <header className="sticky top-0 z-30 bg-surface px-page-margin pt-gutter-lg pb-gutter-sm w-full flex items-center justify-between">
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
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Studio settings and preferences"
            className="inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-surface-card text-primary shadow-soft hover:bg-surface-beige transition-colors duration-150"
          >
            <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <div className="px-page-margin pt-gutter-sm flex flex-col gap-gutter-lg">
        <section className="rounded-lg bg-surface-card p-gutter-lg shadow-soft flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs text-center">
            <h1 className="font-headline text-display-lg-mobile text-primary">
              Sign in to your journey
            </h1>
            <p className="font-body text-body-md text-on-surface-muted">
              {APP_INFO.tagline}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSignIn({
                clientName: loginName.trim() || APP_INFO.clientDefaultName,
                clientEmail: loginEmail.trim() || clientEmail,
              });
            }}
            className="flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="signin-name"
                className="font-title text-title-md text-primary"
              >
                Full name
              </label>
              <input
                id="signin-name"
                type="text"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                className="w-full rounded-lg bg-surface-card border border-outline px-gutter-md py-2.5 font-body text-body-md text-on-surface"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="signin-email"
                className="font-title text-title-md text-primary"
              >
                Email
              </label>
              <input
                id="signin-email"
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full rounded-lg bg-surface-card border border-outline px-gutter-md py-2.5 font-body text-body-md text-on-surface"
              />
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Sign In</span>
            </Button>
          </form>
        </section>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Sticky Top Bar with Settings icon top right */}
      <header className="sticky top-0 z-30 bg-surface px-page-margin pt-gutter-lg pb-gutter-sm w-full flex items-center justify-end">
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Studio settings and preferences"
          className="inline-flex items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-surface-card text-primary shadow-soft hover:bg-surface-beige transition-colors duration-150"
        >
          <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
        </button>
      </header>

      <div className="px-page-margin pt-gutter-sm flex flex-col items-center gap-gutter-lg">

      {/* Circular Avatar & Conscious [Name]! */}
      <section className="flex flex-col items-center gap-gutter-md text-center">
        <div className="w-28 h-28 rounded-full overflow-hidden shadow-soft border-4 border-surface-card bg-surface-beige">
          <ImageWithFallback
            src={IMAGES.meditation}
            alt={`${clientName} mindfulness journey`}
            width={112}
            height={112}
            eager
            className="w-full h-full object-top"
          />
        </div>
        <h1 className="font-headline text-display-lg-mobile text-primary text-balance">
          Conscious
          <br />
          {clientName}!
        </h1>
      </section>

      {/* Studio Links */}
      <section className="w-full grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="rounded-lg bg-surface-card p-gutter-md shadow-soft flex flex-col items-start text-left gap-gutter-xs hover:bg-surface-beige transition-colors duration-150"
        >
          <Sparkles className="w-5 h-5 text-primary" aria-hidden="true" />
          <span className="font-label text-label-lg text-primary">
            About Joanna
          </span>
          <span className="font-body text-body-sm text-on-surface-muted">
            30 yrs experience
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('testimonials')}
          className="rounded-lg bg-surface-card p-gutter-md shadow-soft flex flex-col items-start text-left gap-gutter-xs hover:bg-surface-beige transition-colors duration-150"
        >
          <MessageSquareHeart
            className="w-5 h-5 text-primary"
            aria-hidden="true"
          />
          <span className="font-label text-label-lg text-primary">
            Testimonials
          </span>
          <span className="font-body text-body-sm text-on-surface-muted">
            Client stories
          </span>
        </button>
      </section>

      {/* Emotion Tags */}
      <section className="w-full flex flex-col items-center gap-gutter-sm border-t border-outline pt-gutter-md">
        <h2 className="font-title text-title-md text-primary">Emotion tags</h2>
        <div
          role="radiogroup"
          aria-label="Emotion tags"
          className="flex flex-wrap items-center justify-center gap-gutter-sm"
        >
          {EMOTION_TAGS.map((tag) => {
            const active = activeEmotion === tag;
            return (
              <button
                key={tag}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelectEmotion(tag)}
                className={`min-h-[38px] inline-flex items-center rounded-full px-gutter-md py-1.5 font-label text-label-md transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-secondary-tint text-on-secondary-tint hover:bg-surface-beige'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </section>

      {/* Semicircle Streak Gauge */}
      <section className="w-full flex flex-col items-center gap-gutter-sm">
        <div className="relative w-64 h-40 flex items-end justify-center">
          <svg viewBox="0 0 220 130" className="w-full h-full" aria-hidden="true">
            <path
              d="M 24 112 A 86 86 0 1 1 196 112"
              fill="none"
              stroke="var(--color-secondary-tint)"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <path
              d="M 24 112 A 86 86 0 0 1 168 48"
              fill="none"
              stroke="var(--color-secondary)"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <path
              d="M 155 40 A 86 86 0 0 1 196 112"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="20"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-gutter-sm text-center">
            <span className="font-body text-body-sm text-on-surface-muted">
              Streak
            </span>
            <span className="font-headline text-display-lg-mobile text-primary tabular-nums">
              {streakDays} {streakDays === 1 ? 'Day' : 'Days'}
            </span>
          </div>
        </div>
      </section>

      {/* Customer Profile Details Card */}
      <section
        aria-label="Profile details"
        className="w-full rounded-lg bg-surface-card p-gutter-md shadow-soft flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-headline-md text-primary">
            Profile Details
          </h2>
          {!editingProfile ? (
            <button
              type="button"
              onClick={() => setEditingProfile(true)}
              className="min-h-[36px] inline-flex items-center gap-1.5 rounded-full bg-surface-beige text-primary px-3 py-1 font-label text-label-sm hover:bg-secondary-tint transition-colors"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Edit</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setEditingProfile(false)}
              className="min-h-[36px] inline-flex items-center rounded-full bg-surface-beige text-on-surface-muted px-3 py-1 font-label text-label-sm"
            >
              Cancel
            </button>
          )}
        </div>

        {editingProfile ? (
          <form onSubmit={handleSaveProfile} className="flex flex-col gap-gutter-sm">
            <div className="flex flex-col gap-1">
              <label htmlFor="profile-name" className="font-label text-label-sm text-on-surface-muted">
                Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={draft.clientName}
                onChange={(e) => setDraft({ ...draft, clientName: e.target.value })}
                className="w-full rounded-md bg-surface border border-outline px-3 py-2 font-body text-body-md text-on-surface"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="profile-email" className="font-label text-label-sm text-on-surface-muted">
                Email
              </label>
              <input
                id="profile-email"
                type="email"
                value={draft.clientEmail}
                onChange={(e) => setDraft({ ...draft, clientEmail: e.target.value })}
                className="w-full rounded-md bg-surface border border-outline px-3 py-2 font-body text-body-md text-on-surface"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="profile-phone" className="font-label text-label-sm text-on-surface-muted">
                Phone
              </label>
              <input
                id="profile-phone"
                type="tel"
                value={draft.clientPhone}
                onChange={(e) => setDraft({ ...draft, clientPhone: e.target.value })}
                className="w-full rounded-md bg-surface border border-outline px-3 py-2 font-body text-body-md text-on-surface"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="profile-location" className="font-label text-label-sm text-on-surface-muted">
                Location
              </label>
              <input
                id="profile-location"
                type="text"
                value={draft.clientLocation}
                onChange={(e) => setDraft({ ...draft, clientLocation: e.target.value })}
                className="w-full rounded-md bg-surface border border-outline px-3 py-2 font-body text-body-md text-on-surface"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="profile-focus" className="font-label text-label-sm text-on-surface-muted">
                Personal Focus
              </label>
              <input
                id="profile-focus"
                type="text"
                value={draft.clientFocus}
                onChange={(e) => setDraft({ ...draft, clientFocus: e.target.value })}
                className="w-full rounded-md bg-surface border border-outline px-3 py-2 font-body text-body-md text-on-surface"
              />
            </div>
            <Button type="submit" variant="navy" size="md" className="w-full mt-1">
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Save Profile</span>
            </Button>
          </form>
        ) : (
          <dl className="flex flex-col gap-gutter-sm text-body-md">
            <div className="flex items-center gap-gutter-sm">
              <User className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <dt className="sr-only">Name</dt>
              <dd className="text-on-surface font-title text-title-md">{clientName}</dd>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <dt className="sr-only">Email</dt>
              <dd className="text-on-surface-muted break-all">{clientEmail}</dd>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <dt className="sr-only">Phone</dt>
              <dd className="text-on-surface-muted tabular-nums">{clientPhone}</dd>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <dt className="sr-only">Location</dt>
              <dd className="text-on-surface-muted">{clientLocation}</dd>
            </div>
            <div className="flex items-center gap-gutter-sm pt-1 border-t border-outline">
              <Sparkles className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <dt className="sr-only">Focus</dt>
              <dd className="text-primary font-label text-label-md">{clientFocus}</dd>
            </div>
          </dl>
        )}
      </section>

      {/* Sign Out Button */}
      <button
        type="button"
        onClick={onSignOut}
        className="w-full min-h-[48px] rounded-full bg-surface-card border border-outline text-danger px-gutter-lg py-3 font-label text-label-lg shadow-soft inline-flex items-center justify-center gap-gutter-sm hover:bg-surface-beige transition-colors duration-150"
      >
        <LogOut className="w-4 h-4" aria-hidden="true" />
        <span>Sign Out</span>
      </button>
      </div>
    </div>
  );
}
