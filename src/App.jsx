import React, { useEffect, useMemo, useRef, useState } from 'react';
import { APP_INFO } from './config';
import {
  EXPLORE_ITEMS,
  INITIAL_JOURNAL_ENTRIES,
  INITIAL_PINS,
  MOOD_OPTIONS,
  SERVICES,
} from './data/mockData';
import { useAppShellLayout } from './hooks/useAppShellLayout';
import { useToast } from './hooks/useToast';
import PhoneFrame from './components/layout/PhoneFrame';
import BottomNav from './components/layout/BottomNav';
import TopProgressBar from './components/layout/TopProgressBar';
import ToastViewport from './components/ui/ToastViewport';
import PracticeDetailSheet from './components/sheets/PracticeDetailSheet';
import ServiceDetailSheet from './components/sheets/ServiceDetailSheet';
import SettingsSheet from './components/sheets/SettingsSheet';
import JournalEntrySheet from './components/sheets/JournalEntrySheet';
import CallConfirmSheet from './components/sheets/CallConfirmSheet';
import FaqLegalSheet from './components/sheets/FaqLegalSheet';
import HomeScreen from './screens/HomeScreen';
import ExploreLearnScreen from './screens/ExploreLearnScreen';
import BookSessionScreen from './screens/BookSessionScreen';
import PinsBoardScreen from './screens/PinsBoardScreen';
import MyJourneyScreen from './screens/MyJourneyScreen';
import ServicesScreen from './screens/ServicesScreen';
import AboutJoannaScreen from './screens/AboutJoannaScreen';
import TestimonialsScreen from './screens/TestimonialsScreen';

const STORAGE_KEY = 'the_mindful_mind_state_v1';

const DEFAULT_STATE = {
  clientName: APP_INFO.clientDefaultName,
  clientEmail: 'elena@mindfulmindla.com',
  clientPhone: '(213) 555-0148',
  clientLocation: 'Los Angeles, CA',
  clientFocus: 'Self-Awareness & Stress Reduction',
  signedIn: true,
  theme: APP_INFO.defaultTheme,
  moodIndex: 3, // Calm
  streakDays: 1,
  activeEmotion: 'happy',
  remindersEnabled: true,
  pins: INITIAL_PINS,
  journalEntries: INITIAL_JOURNAL_ENTRIES,
  upcomingSession: {
    serviceId: SERVICES[0].id,
    serviceTitle: SERVICES[0].title,
    format: 'in-person',
    dateId: '2026-12-05',
    dateLabel: 'Thu, Dec 5',
    time: '9:30 AM',
    notes: '',
  },
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  useAppShellLayout();
  const { toasts, showToast, dismissToast } = useToast();

  const [state, setState] = useState(loadInitialState);
  const [screen, setScreen] = useState('home');
  const [history, setHistory] = useState(['home']);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState(SERVICES[0].id);
  const [exploreFilter, setExploreFilter] = useState('For you');

  // Sheet states
  const [activePractice, setActivePractice] = useState(null);
  const [activeService, setActiveService] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [journalTimeframe, setJournalTimeframe] = useState(null);
  const [callSheetOpen, setCallSheetOpen] = useState(false);
  const [faqSheetOpen, setFaqSheetOpen] = useState(false);

  const mainScrollRef = useRef(null);

  // Persist state + keep default Mindful theme active on document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', APP_INFO.defaultTheme);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const anySheetOpen = Boolean(
    activePractice ||
      activeService ||
      settingsOpen ||
      journalTimeframe ||
      callSheetOpen ||
      faqSheetOpen
  );

  const navigate = (nextScreen, options = {}) => {
    if (options.serviceId) {
      setBookingServiceId(options.serviceId);
    }
    if (options.exploreFilter) {
      setExploreFilter(options.exploreFilter);
    } else if (nextScreen === 'explore') {
      setExploreFilter('For you');
    }
    if (nextScreen === screen) {
      if (mainScrollRef.current) {
        mainScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    setIsTransitioning(true);
    setScreen(nextScreen);
    setHistory((prev) => [...prev.slice(-10), nextScreen]);

    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }

    setTimeout(() => {
      setIsTransitioning(false);
    }, 220);
  };

  const goBack = (fallback = 'home') => {
    if (history.length > 1) {
      const nextHistory = history.slice(0, -1);
      const prevScreen = nextHistory[nextHistory.length - 1] || fallback;
      setHistory(nextHistory);
      setScreen(prevScreen);
      if (mainScrollRef.current) mainScrollRef.current.scrollTop = 0;
    } else {
      navigate(fallback);
    }
  };

  const pinnedIds = useMemo(() => state.pins.map((p) => p.id), [state.pins]);

  const handleTogglePin = (item) => {
    setState((prev) => {
      const exists = prev.pins.some((p) => p.id === item.id);
      const nextPins = exists
        ? prev.pins.filter((p) => p.id !== item.id)
        : [
            {
              id: item.id,
              title: item.title,
              image: item.image,
              imageAlt: item.imageAlt,
              source: 'Created',
              targetScreen: 'explore',
            },
            ...prev.pins,
          ];
      showToast(
        exists ? 'Removed from Pins Board' : 'Saved to Pins Board',
        'success'
      );
      return { ...prev, pins: nextPins };
    });
  };

  const handleChangeMood = (index) => {
    const mood = MOOD_OPTIONS[index] || MOOD_OPTIONS[3];
    setState((prev) => ({
      ...prev,
      moodIndex: index,
      activeEmotion: mood.tag,
    }));
    showToast(`Feeling ${mood.label.toLowerCase()} — ${mood.prompt}`);
  };

  const handleConfirmBooking = (booking) => {
    setState((prev) => ({
      ...prev,
      upcomingSession: booking,
      streakDays: Math.max(1, prev.streakDays),
    }));
    showToast(
      `${booking.serviceTitle} requested for ${booking.dateLabel} • ${booking.time}`,
      'success'
    );
  };

  const handleSaveJournal = ({ timeframe, title, body }) => {
    const nowLabel = new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });
    const newEntry = {
      id: `j-${Date.now()}`,
      title,
      time: timeframe === 'Today' ? nowLabel : timeframe,
      body,
    };
    setState((prev) => ({
      ...prev,
      journalEntries: {
        ...prev.journalEntries,
        [timeframe]: [newEntry, ...(prev.journalEntries[timeframe] || [])],
      },
    }));
    showToast('Reflection added to Journal Board', 'success');
  };

  const handleResetDemo = () => {
    setState(DEFAULT_STATE);
    localStorage.removeItem(STORAGE_KEY);
    showToast('Demo data restored');
  };

  // Recommended item on Home (matches Stitch "Set a goal for your practice")
  const recommendedHomeItem =
    EXPLORE_ITEMS.find((item) => item.id === 'set-a-goal') || EXPLORE_ITEMS[0];

  // Active bottom nav tab mapping (sub-screens highlight their parent tab)
  const activeNavTab =
    screen === 'services'
      ? 'home'
      : screen === 'about' || screen === 'testimonials'
      ? 'journey'
      : screen;

  return (
    <PhoneFrame>
      <TopProgressBar active={isTransitioning} />
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />

      <main
        ref={mainScrollRef}
        className="flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden pb-28 no-scrollbar"
      >
        <div key={screen} className="screen-enter tablet-container">
          {screen === 'home' && (
            <HomeScreen
              clientName={state.clientName}
              moodIndex={state.moodIndex}
              onChangeMood={handleChangeMood}
              recommendedItem={recommendedHomeItem}
              isRecommendedPinned={pinnedIds.includes(recommendedHomeItem.id)}
              onTogglePin={handleTogglePin}
              onOpenPractice={(item) => setActivePractice(item)}
              onSelectService={(svc) => setActiveService(svc)}
              onOpenCallSheet={() => setCallSheetOpen(true)}
              upcomingSession={state.upcomingSession}
              onNavigate={navigate}
            />
          )}

          {screen === 'explore' && (
            <ExploreLearnScreen
              initialFilter={exploreFilter}
              pinnedIds={pinnedIds}
              onTogglePin={handleTogglePin}
              onOpenPractice={(item) => setActivePractice(item)}
              onNavigate={navigate}
            />
          )}

          {screen === 'book' && (
            <BookSessionScreen
              initialServiceId={bookingServiceId}
              upcomingSession={state.upcomingSession}
              onConfirmBooking={handleConfirmBooking}
              onBack={() => goBack('services')}
            />
          )}

          {screen === 'pins' && (
            <PinsBoardScreen
              pins={state.pins}
              journalEntries={state.journalEntries}
              onOpenNewJournal={(tf) => setJournalTimeframe(tf)}
              onNavigate={navigate}
            />
          )}

          {screen === 'journey' && (
            <MyJourneyScreen
              clientName={state.clientName}
              clientEmail={state.clientEmail}
              clientPhone={state.clientPhone}
              clientLocation={state.clientLocation}
              clientFocus={state.clientFocus}
              signedIn={state.signedIn}
              streakDays={state.streakDays}
              activeEmotion={state.activeEmotion}
              onSelectEmotion={(emotion) =>
                setState((prev) => ({ ...prev, activeEmotion: emotion }))
              }
              onUpdateProfile={(profile) => {
                setState((prev) => ({ ...prev, ...profile }));
                showToast('Profile details updated', 'success');
              }}
              onSignOut={() => {
                setState((prev) => ({ ...prev, signedIn: false }));
                showToast('Signed out of your account');
              }}
              onSignIn={(profile) => {
                setState((prev) => ({
                  ...prev,
                  ...profile,
                  signedIn: true,
                }));
                showToast(`Welcome back, ${profile.clientName || state.clientName}`, 'success');
              }}
              onOpenSettings={() => setSettingsOpen(true)}
              onNavigate={navigate}
            />
          )}

          {screen === 'services' && (
            <ServicesScreen
              onBack={() => goBack('home')}
              onSelectService={(svc) => setActiveService(svc)}
              onBookService={(serviceId) =>
                navigate('book', { serviceId })
              }
            />
          )}

          {screen === 'about' && (
            <AboutJoannaScreen
              onBack={() => goBack('journey')}
              onOpenCallSheet={() => setCallSheetOpen(true)}
              onNavigateTestimonials={() => navigate('testimonials')}
              onOpenFaqs={() => setFaqSheetOpen(true)}
            />
          )}

          {screen === 'testimonials' && (
            <TestimonialsScreen
              onBack={() => goBack('about')}
              onBookSession={() => navigate('book')}
            />
          )}
        </div>
      </main>

      <BottomNav
        activeTab={activeNavTab}
        onNavigate={(tab) => navigate(tab)}
        hidden={anySheetOpen}
      />

      {/* Portal-rendered BottomSheets inside #app-shell */}
      <PracticeDetailSheet
        item={activePractice}
        isPinned={
          activePractice ? pinnedIds.includes(activePractice.id) : false
        }
        onTogglePin={handleTogglePin}
        onBookService={(serviceId) => navigate('book', { serviceId })}
        onClose={() => setActivePractice(null)}
      />

      <ServiceDetailSheet
        service={activeService}
        onBook={(serviceId) => navigate('book', { serviceId })}
        onClose={() => setActiveService(null)}
      />

      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        clientName={state.clientName}
        onUpdateName={(name) =>
          setState((prev) => ({ ...prev, clientName: name }))
        }
        remindersEnabled={state.remindersEnabled}
        onToggleReminders={() =>
          setState((prev) => ({
            ...prev,
            remindersEnabled: !prev.remindersEnabled,
          }))
        }
        onResetDemo={handleResetDemo}
        onNavigateAbout={() => navigate('about')}
        onOpenFaqs={() => setFaqSheetOpen(true)}
      />

      <JournalEntrySheet
        open={Boolean(journalTimeframe)}
        timeframe={journalTimeframe || 'Today'}
        onSave={handleSaveJournal}
        onClose={() => setJournalTimeframe(null)}
      />

      <CallConfirmSheet
        open={callSheetOpen}
        onClose={() => setCallSheetOpen(false)}
      />

      <FaqLegalSheet
        open={faqSheetOpen}
        onClose={() => setFaqSheetOpen(false)}
      />
    </PhoneFrame>
  );
}
