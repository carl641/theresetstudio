/* ==========================================================================
   Site-wide configuration.

   BEFORE LAUNCH: every value marked TODO below is a placeholder and must be
   replaced with real studio details. Nothing else in the codebase hardcodes
   these, so editing this file updates the whole site.
   ========================================================================== */

export const site = {
  name: 'The Reset Studio',
  tagline: 'Reset your body. Reset your mind. Return to yourself.',
  description:
    'A luxury wellness and recovery studio built around nervous system regulation, recovery and longevity. Contrast therapy, infrared sauna, cold plunge, red light, compression and chiropractic care under one roof.',

  /* TODO: replace with the studio address. Leave the fields empty and the
     contact page renders a considered "location announced soon" state
     instead of a broken map. */
  address: {
    line1: '',
    line2: '',
    city: '',
    region: '',
    postal: '',
    country: 'US',
  },

  /* TODO: replace. 555 numbers are reserved for fiction, so this is safe to
     ship in a preview but must not go live. */
  phone: '(555) 014-2200',
  phoneHref: 'tel:+15550142200',

  /* TODO: confirm the real inbox. */
  email: 'hello@theresetstudio.com',

  /* TODO: point at the real booking system (Jane, Mindbody, Acuity, Square).
     Every "Book a Visit" button on the site reads this one value. */
  bookingUrl: '/contact/#book',

  social: [
    // TODO: replace handles, or delete a row to remove the icon.
    { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
    { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  ],

  /* TODO: confirm opening hours. `null` renders as "By appointment". */
  hours: [
    { days: 'Monday to Thursday', open: '7:00am', close: '7:00pm' },
    { days: 'Friday', open: '7:00am', close: '5:00pm' },
    { days: 'Saturday', open: '8:00am', close: '2:00pm' },
    { days: 'Sunday', open: null, close: null },
  ],

  /* Legal entity that provides chiropractic services. The Reset Studio stays
     the consumer-facing brand; this string is the attribution used wherever
     chiropractic care appears. */
  clinicalEntity: 'Dr. Candy, LLC',
  practitioner: {
    name: 'Dr. Candy Ellis',
    credential: 'DC',
    role: 'Founder and Chiropractic Physician',
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; note?: string }[];
};

export const nav: NavItem[] = [
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Memberships', href: '/memberships/' },
  { label: 'First Visit', href: '/first-visit/' },
  { label: 'Education', href: '/education/' },
  { label: 'Contact', href: '/contact/' },
];

/* One label per intent, used everywhere. Booking is always "Book a Visit". */
export const cta = {
  book: 'Book a Visit',
  services: 'Explore Services',
  memberships: 'See Memberships',
} as const;

export const legalDisclaimer =
  'The Reset Studio provides wellness and recovery services. Chiropractic care is provided by ' +
  site.clinicalEntity +
  '. Information on this site is educational and is not a substitute for diagnosis or treatment by a qualified healthcare provider.';
