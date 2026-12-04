import logoImage from './assets/images/logo.png';

/**
 * Central application branding and configuration.
 * Update name, tagline, contact info, or defaultTheme here.
 */
export const APP_INFO = {
  name: 'The Mindful Mind',
  shortName: 'Mindful',
  tagline: 'The Journey Begins With Just One Step',
  subTagline: 'Life is an Experience, "Dwell in possibility"!',
  serviceType: 'Mindfulness Coaching, Counseling & Expressive Arts',
  logo: logoImage,
  practitioner: {
    name: 'Joanna Gates',
    role: 'Creator of The Mindful Mind and The Mindful Mind Experience',
    experience: '30 Years Experience',
    location: 'Los Angeles, CA',
    address: '533 Colyton St., Los Angeles 90013',
    phone: '(213) 298-0019',
    phoneHref: 'tel:+12132980019',
    email: 'JoannaGates@MindfulMindLA.com',
    website: 'https://mindfulmindla.com',
    setmoreUrl: 'https://themindfulmind.setmore.com/',
  },
  defaultTheme: 'mindful',
  clientDefaultName: 'Elena',
};

export const THEME_OPTIONS = [
  { id: 'mindful', label: 'Mindful', swatch: '#1F3A5F', accent: '#D9534F' },
  { id: 'coral', label: 'Coral', swatch: '#EF5A78', accent: '#F2C14E' },
  { id: 'lime', label: 'Lime', swatch: '#1E2420', accent: '#C6F135' },
  { id: 'mint', label: 'Mint', swatch: '#0F4C4A', accent: '#5EEAD4' },
  { id: 'lavender', label: 'Lavender', swatch: '#35256B', accent: '#F9A8D4' },
];
