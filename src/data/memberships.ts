/* ==========================================================================
   Memberships, packages and gift cards.

   PRICING IS A PLACEHOLDER. Every `price` and `priceNote` below needs to be
   confirmed before launch, and ideally kept in sync with whatever the booking
   system charges. Set `price: null` on any tier to render "Pricing on request"
   instead of a number.
   ========================================================================== */

export type Membership = {
  slug: string;
  name: string;
  /** One line that says who this is for. */
  positioning: string;
  price: number | null;
  priceNote: string;
  includes: string[];
  /** Rendered as the raised tier. Exactly one membership should set this. */
  highlight?: boolean;
};

export const memberships: Membership[] = [
  {
    slug: 'the-reset',
    name: 'The Reset',
    positioning:
      'For people building a consistent recovery habit around sauna, plunge and compression.',
    price: 189,
    priceNote: 'per month',
    includes: [
      'Six wellness and recovery sessions each month',
      'Unused sessions roll over for thirty days',
      'Member rate on any additional session',
      'Priority booking window ahead of general release',
      'Bring a guest once a month at the member rate',
    ],
  },
  {
    slug: 'the-reset-complete',
    name: 'The Reset Complete',
    positioning:
      'For people managing pain or performance who want recovery and clinical care in the same place.',
    price: 329,
    priceNote: 'per month',
    highlight: true,
    includes: [
      'Ten wellness and recovery sessions each month',
      'Two chiropractic visits each month with Dr. Candy Ellis',
      'Unused sessions roll over for thirty days',
      'Member rate on any additional session or therapy',
      'Priority booking window ahead of general release',
      'A seasonal review of your plan as your goals change',
      'Bring a guest twice a month at the member rate',
    ],
  },
];

export type Package = {
  name: string;
  detail: string;
  sessions: number;
  note: string;
};

export const packages: Package[] = [
  {
    name: 'Starter Five',
    detail: 'Five sessions across any wellness and recovery service.',
    sessions: 5,
    note: 'The usual way people find out which therapies they respond to.',
  },
  {
    name: 'Contrast Ten',
    detail: 'Ten contrast therapy sessions, sauna and plunge together.',
    sessions: 10,
    note: 'Built for the people who came once and immediately understood.',
  },
  {
    name: 'Recovery Twenty',
    detail: 'Twenty sessions to use across any recovery service, any combination.',
    sessions: 20,
    note: 'Our best per-session value outside of membership.',
  },
];

export const giftCard = {
  title: 'Gift Cards',
  body: 'Available in any amount or as a specific experience. Redeemable against any wellness and recovery service, membership or package. Delivered by email immediately or printed for you to hand over.',
  /* TODO: replace with the gift card purchase link once the booking system
     is live. Until then this points at the contact page. */
  href: '/contact/',
};

/* Benefits shown as a general membership case, separate from tier specifics. */
export const membershipBenefits = [
  {
    title: 'Consistency is the active ingredient',
    body: 'Almost every therapy in the studio works cumulatively. One sauna is pleasant. Two a week for three months is a different thing entirely, and membership is how people actually get there.',
  },
  {
    title: 'One plan across both sides of the studio',
    body: 'Your recovery work and your chiropractic care are coordinated rather than scheduled separately by two people who never speak. That is the reason both live under one roof.',
  },
  {
    title: 'Booking you can rely on',
    body: 'Members get a priority window before appointments open generally, which matters most for evening and Saturday slots.',
  },
  {
    title: 'Room to bring someone',
    body: 'Guest passes at the member rate, because the people who benefit most are usually the ones being dragged in by someone else.',
  },
];
