/* ==========================================================================
   Service catalogue.

   Adding a service to this array is all that is required to publish it. The
   services index, the navigation mega menu, the home page grid, the related
   rail and a full detail page at /services/<slug>/ are all generated from it.

   NOTE ON DURATIONS: the values below are typical session lengths for each
   modality and are placeholders until the studio confirms its own booking
   grid. Pricing is deliberately absent so it lives in the booking system and
   never goes stale on the marketing site.
   ========================================================================== */

export type ServiceCategory = 'recovery' | 'chiropractic';

export type Service = {
  slug: string;
  name: string;
  /** Short form used in tight spaces such as the mega menu and related rail. */
  shortName?: string;
  category: ServiceCategory;
  /** One line. Appears on cards and in the mega menu. */
  tagline: string;
  /** Two sentences maximum. Used for meta description and card body. */
  summary: string;
  duration: string;
  /** Equipment or partner brand, shown as a quiet line on the detail page. */
  brandNote?: string;
  intro: string[];
  benefits: string[];
  experience: { title: string; body: string }[];
  bestFor: string[];
  /** Slugs of services that pair well in the same visit. */
  pairsWith: string[];
  /**
   * Card and detail-page image. Either a path under /public (the abstract
   * light-field placeholders from scripts/generate-media.py) or an absolute
   * CDN URL where real equipment photography exists. src/lib/url.ts passes
   * absolute URLs through untouched.
   */
  media: string;
  /**
   * Set only where `media` is a real photograph. Placeholder fields stay
   * decorative and keep an empty alt.
   */
  mediaAlt?: string;
  /** Surfaces on the home page grid. Keep to four or five. */
  featured?: boolean;
};

export const categories: Record<
  ServiceCategory,
  { label: string; shortLabel: string; blurb: string; providedBy?: string }
> = {
  recovery: {
    label: 'Wellness and Recovery',
    shortLabel: 'Wellness and Recovery',
    blurb:
      'Curated therapies that work on the systems underneath how you feel: circulation, lymph, sleep pressure, inflammation and the pace of your nervous system.',
  },
  chiropractic: {
    label: 'Chiropractic Care',
    shortLabel: 'Chiropractic Care',
    blurb:
      'Hands-on clinical care for pain, mobility and structural function, integrated into the same visit as your recovery work.',
    providedBy: 'Dr. Candy, LLC',
  },
};

export const services: Service[] = [
  /* ---------------------------------------------------------------- recovery */
  {
    slug: 'contrast-therapy',
    name: 'Contrast Therapy',
    category: 'recovery',
    tagline: 'Heat and cold in deliberate sequence.',
    summary:
      'Alternating rounds of infrared heat and cold water, timed and guided. The signature Reset Studio experience and the fastest way to feel what deliberate recovery does.',
    duration: '60 minutes',
    featured: true,
    media: '/media/field-thermal.webp',
    intro: [
      'Contrast therapy is the reason most people walk through our door. You move between the infrared sauna and the cold plunge in timed rounds, and the two extremes do something neither does alone.',
      'Heat opens the periphery. Cold closes it. Cycling between them creates a pumping effect through the vascular and lymphatic systems, and asks your nervous system to move from activation back to calm on purpose. That practiced return is the skill we are actually training.',
    ],
    benefits: [
      'Supports circulation and the movement of lymph',
      'Trains a faster return to calm after stress',
      'May reduce post-exercise soreness',
      'Leaves most people noticeably clearer for the rest of the day',
    ],
    experience: [
      {
        title: 'Settle',
        body: 'You start in the sauna. Fifteen minutes, low light, nothing asked of you. Most of the session is spent letting your shoulders come down.',
      },
      {
        title: 'Cycle',
        body: 'Three rounds of heat and cold, with a guided breath at each transition. Cold exposure is kept short and you set the pace. Nobody is going to talk you into a fourth round.',
      },
      {
        title: 'Land',
        body: 'The last ten minutes are the point. You rest warm and still while your system finds its own baseline again.',
      },
    ],
    bestFor: [
      'Stress resilience and burnout recovery',
      'Athletic recovery between hard sessions',
      'Sleep quality',
      'Anyone new to the studio',
    ],
    pairsWith: ['vibroacoustic-sound-therapy', 'normatec-compression', 'chiropractic-adjustments'],
  },
  {
    slug: 'infrared-sauna',
    name: 'Infrared Sauna',
    category: 'recovery',
    tagline: 'Deep, dry heat at a temperature you can stay in.',
    summary:
      'Full-spectrum infrared warms the body directly rather than heating the air around it, so sessions are longer, gentler and easier to tolerate than a traditional sauna.',
    duration: '40 minutes',
    brandNote: 'Featuring Clearlight®',
    featured: true,
    media: 'https://5nuljfj866.ucarecd.net/f379b33b-6a37-4c28-b40d-f9af7bb0946f/-/preview/1000x545/',
    mediaAlt: 'The studio’s private full-spectrum infrared sauna cabin.',
    intro: [
      'A traditional sauna heats the room and the room heats you. Infrared skips the middle step and warms tissue directly, which means a session at a far more comfortable air temperature still raises your core temperature meaningfully.',
      'The practical difference is time. Most people cannot sit in a 190 degree room for forty minutes. They can sit in ours, and the longer, steadier exposure is what makes the session feel restorative rather than endured.',
    ],
    benefits: [
      'Passive cardiovascular load without joint impact',
      'Supports muscle relaxation and recovery',
      'Regular sauna use is associated with better sleep quality',
      'A genuinely quiet forty minutes, which is its own therapy',
    ],
    experience: [
      {
        title: 'Your room, your settings',
        body: 'Private cabin, chromotherapy lighting, and a temperature you can adjust. Bring headphones or take the silence.',
      },
      {
        title: 'Forty minutes',
        body: 'Long enough for a real thermal load, short enough to fit into a lunch break. Water is provided and we will remind you to use it.',
      },
      {
        title: 'Cool down',
        body: 'A quiet space to sit afterwards so you are not walking straight from heat into traffic.',
      },
    ],
    bestFor: [
      'Sleep and evening wind-down',
      'Muscle tension and stiffness',
      'Anyone who finds traditional saunas too aggressive',
      'Recovery days',
    ],
    pairsWith: ['cold-plunge', 'red-light-therapy', 'flowpresso'],
  },
  {
    slug: 'cold-plunge',
    name: 'Cold Plunge',
    category: 'recovery',
    tagline: 'Short, controlled cold. Guided every time.',
    summary:
      'A filtered, temperature-controlled plunge used in brief exposures. Coached breathing makes the difference between enduring cold and actually training your response to it.',
    duration: '20 minutes',
    featured: true,
    media: 'https://5nuljfj866.ucarecd.net/6d365fce-ed81-40df-bfda-88df6faf07e7/-/preview/1000x545/',
    mediaAlt: 'The studio’s temperature-controlled cold plunge tub.',
    intro: [
      'Cold plunging has a reputation for machismo that we have no interest in. The useful part is not how long you last. It is the moment your body wants to panic and you practice staying with it.',
      'Sessions are short by design. Two to three minutes of exposure is where the research sits for most of the outcomes people come here for, and we would rather you do that consistently than do six minutes once and never return.',
    ],
    benefits: [
      'Practises nervous system regulation under real stress',
      'May reduce perceived muscle soreness after training',
      'A reliable lift in alertness and mood for hours afterwards',
      'Builds genuine stress tolerance over weeks, not minutes',
    ],
    experience: [
      {
        title: 'Before you get in',
        body: 'We walk through the breathing first, on dry land. The exhale is longer than the inhale. That is most of the technique.',
      },
      {
        title: 'In the water',
        body: 'Two to three minutes for most people, less on your first visit. A timer you can see and someone in the room with you.',
      },
      {
        title: 'The rewarm',
        body: 'We let you rewarm naturally rather than jumping straight back into heat, unless you are doing a full contrast cycle.',
      },
    ],
    bestFor: [
      'Stress resilience',
      'Morning energy and focus',
      'Athletic recovery',
      'Anyone who has been curious but nervous about cold',
    ],
    pairsWith: ['infrared-sauna', 'contrast-therapy', 'vibroacoustic-sound-therapy'],
  },
  {
    slug: 'red-light-therapy',
    name: 'Red Light Therapy',
    category: 'recovery',
    tagline: 'Red and near-infrared light at therapeutic wavelengths.',
    summary:
      'Full-body exposure to specific wavelengths of red and near-infrared light, studied for their effect on cellular energy production, skin and tissue recovery.',
    duration: '20 minutes',
    featured: true,
    media: 'https://5nuljfj866.ucarecd.net/f8e63994-6626-4208-95d3-15519ea21e75/-/preview/1000x560/',
    mediaAlt: 'The full-body red and near-infrared light therapy panel.',
    intro: [
      'Red light therapy, sometimes called photobiomodulation, delivers light at wavelengths that tissue absorbs rather than reflects. The research interest centres on mitochondria and the cellular energy they produce.',
      'It is one of the least dramatic things we offer. You stand in front of a panel, it is warm and bright, and twenty minutes later you leave. The effects are cumulative and show up over weeks of consistent sessions rather than in a single visit.',
    ],
    benefits: [
      'Studied for skin tone, texture and collagen support',
      'May support muscle recovery and tissue repair',
      'No downtime and no post-session sensitivity',
      'Stacks easily onto any other service',
    ],
    experience: [
      {
        title: 'Twenty minutes, standing',
        body: 'Protective eyewear provided. You rotate partway through so exposure is even.',
      },
      {
        title: 'Skin exposed',
        body: 'Light needs to reach tissue, so the more skin exposed the better. Private room, your comfort level.',
      },
      {
        title: 'Straight back to your day',
        body: 'No cool-down needed. This is the service people book on a lunch break.',
      },
    ],
    bestFor: [
      'Skin health and healthy aging',
      'Training recovery',
      'Adding to a sauna or plunge visit',
      'Consistency-minded clients',
    ],
    pairsWith: ['infrared-sauna', 'neurological-light-therapy', 'normatec-compression'],
  },
  {
    slug: 'flowpresso',
    name: 'Flowpresso® Lymphatic Compression Therapy',
    shortName: 'Flowpresso® Therapy',
    category: 'recovery',
    tagline: 'Compression, heat and deep pressure in one garment.',
    summary:
      'A three-in-one therapy that combines sequential compression, far infrared heat and deep pressure across the whole body. Most clients describe it as the deepest rest they have had in months.',
    duration: '45 minutes',
    brandNote: 'Featuring Flowpresso®',
    media: 'https://5nuljfj866.ucarecd.net/67725d9f-b797-4248-9344-69fa5f60d3e0/-/preview/722x482/',
    mediaAlt: 'The Flowpresso compression garment laid out on the treatment table.',
    intro: [
      'Flowpresso wraps the body in a garment that applies gentle sequential compression, far infrared warmth and sustained deep pressure at the same time. The combination is aimed at the lymphatic system, which has no pump of its own and relies on movement and pressure to circulate.',
      'The deep pressure component is why people fall asleep in this one. Broad, even, sustained pressure across the body is a well-documented route into a parasympathetic state, which is the same principle behind a weighted blanket, applied with far more precision.',
    ],
    benefits: [
      'Supports lymphatic movement and fluid balance',
      'Deep pressure that reliably shifts the nervous system toward rest',
      'A common favourite for clients managing swelling or heaviness',
      'You do nothing for forty-five minutes, which is the point',
    ],
    experience: [
      {
        title: 'Dressed and wrapped',
        body: 'You stay fully clothed in comfortable layers. The garment covers legs, abdomen and arms.',
      },
      {
        title: 'Three systems at once',
        body: 'Compression cycles, warmth builds, and pressure holds steady. Nothing is sharp or sudden.',
      },
      {
        title: 'Coming back',
        body: 'We leave time at the end because people genuinely need a minute. Water and a quiet chair.',
      },
    ],
    bestFor: [
      'Lymphatic health and fluid retention',
      'Perimenopause and menopause support',
      'Burnout and sleep difficulty',
      'Anyone who struggles to switch off',
    ],
    pairsWith: ['infrared-sauna', 'vibroacoustic-sound-therapy', 'red-light-therapy'],
  },
  {
    slug: 'normatec-compression',
    name: 'NormaTec® Compression Therapy',
    shortName: 'NormaTec® Compression',
    category: 'recovery',
    tagline: 'Dynamic compression for legs, hips and arms.',
    summary:
      'Pneumatic compression boots that use patterned pulsing to move fluid out of the limbs. The recovery tool professional athletes have used for years, available by the session.',
    duration: '30 minutes',
    brandNote: 'Featuring NormaTec®',
    media: 'https://5nuljfj866.ucarecd.net/08dac7cb-e829-4175-a2dd-9988e8b5fdd5/-/preview/1000x562/',
    mediaAlt: 'NormaTec pneumatic compression boots beside a recliner.',
    intro: [
      'NormaTec boots inflate in a patterned sequence from the feet upward, holding and releasing in a rhythm designed to move fluid toward the core rather than simply squeezing.',
      'This is the most straightforwardly practical service in the studio. If you have trained hard, stood all day, flown recently or spent a week in shoes you regret, thirty minutes in the boots does something you can feel immediately.',
    ],
    benefits: [
      'Moves fluid out of tired or swollen limbs',
      'May reduce post-training soreness',
      'Immediate, obvious relief for heavy legs',
      'Easy to add to the end of any visit',
    ],
    experience: [
      {
        title: 'Boots on, seat back',
        body: 'You stay clothed. Legs are standard, with arm and hip attachments available.',
      },
      {
        title: 'Your pressure',
        body: 'Intensity is adjustable throughout. Firm should feel good, never sharp.',
      },
      {
        title: 'Thirty minutes',
        body: 'Long enough to matter, short enough to book on the way home.',
      },
    ],
    bestFor: [
      'Athletic recovery and training blocks',
      'Heavy or swollen legs',
      'Travel recovery',
      'People on their feet all day',
    ],
    pairsWith: ['contrast-therapy', 'red-light-therapy', 'chiropractic-adjustments'],
  },
  {
    slug: 'vibroacoustic-sound-therapy',
    name: 'Vibroacoustic Sound Therapy',
    shortName: 'Sound Therapy',
    category: 'recovery',
    tagline: 'Low-frequency sound you feel as much as hear.',
    summary:
      'Music and low-frequency vibration delivered through the body rather than only through the ears, used to guide the nervous system into a slower, more restorative state.',
    duration: '30 minutes',
    brandNote: 'Featuring Zenthesia®',
    media: 'https://5nuljfj866.ucarecd.net/bcd3271c-1e98-48da-bf0f-fd775b18856e/-/preview/600x600/',
    mediaAlt: 'The Zenthesia vibroacoustic sound therapy table.',
    intro: [
      'Vibroacoustic therapy transmits low-frequency sound through a table into the body. You hear the music, and you also feel it, which is a strange and quite specific sensation for about ninety seconds before it becomes deeply comfortable.',
      'The intent is entrainment. Slow, steady, predictable input gives an overstimulated nervous system something simple to follow, and it tends to follow it downward.',
    ],
    benefits: [
      'A direct route into parasympathetic rest',
      'Useful for people who cannot meditate and have stopped trying',
      'Frequently reported improvement in sleep that night',
      'No effort required from you at all',
    ],
    experience: [
      {
        title: 'Lie down',
        body: 'Fully clothed, on your back, blanket if you want one. Lights come down.',
      },
      {
        title: 'The programme',
        body: 'A composed session of frequency and music. You are not being asked to focus on anything.',
      },
      {
        title: 'A slow exit',
        body: 'We bring the room back up gradually. Do not schedule anything urgent afterwards.',
      },
    ],
    bestFor: [
      'Nervous system regulation',
      'Sleep difficulty and racing thoughts',
      'Burnout recovery',
      'Anyone who finds stillness hard',
    ],
    pairsWith: ['flowpresso', 'contrast-therapy', 'neurological-light-therapy'],
  },
  {
    slug: 'neurological-light-therapy',
    name: 'Neurological Light Therapy',
    shortName: 'Neuro Light Therapy',
    category: 'recovery',
    tagline: 'Patterned light and sound for focus and calm.',
    summary:
      'Rhythmic light and audio delivered through a visor and headphones, using patterned frequency to guide brain states toward focus, calm or sleep depending on the programme.',
    duration: '25 minutes',
    media: 'https://5nuljfj866.ucarecd.net/12c5b317-050e-41aa-8955-2adc36acfff3/-/preview/700x454/',
    mediaAlt: 'The neurological light therapy visor and headphones.',
    intro: [
      'This one surprises people. You wear a visor and headphones, and patterned light and sound are delivered at specific frequencies. With your eyes closed you see colour, shape and movement that is not on any screen.',
      'Different programmes target different states. There is one for focus, one for calm and one aimed at sleep. It is the closest thing in the studio to a guided experience without anyone talking you through it.',
    ],
    benefits: [
      'Programmes targeted at focus, calm or sleep',
      'A structured way into meditative states',
      'Short enough to use regularly',
      'Genuinely enjoyable, which matters for consistency',
    ],
    experience: [
      {
        title: 'Choose a programme',
        body: 'We will ask what you want out of the session and pick accordingly.',
      },
      {
        title: 'Eyes closed, twenty-five minutes',
        body: 'Reclined in a private room. Brightness is adjustable and you can stop at any point.',
      },
      {
        title: 'Reorient',
        body: 'A few minutes of ordinary light before you head out.',
      },
    ],
    bestFor: [
      'Focus and mental clarity',
      'Stress and overstimulation',
      'Sleep onset difficulty',
      'Curious first-timers',
    ],
    pairsWith: ['vibroacoustic-sound-therapy', 'red-light-therapy', 'infrared-sauna'],
  },

  /* ----------------------------------------------------------- chiropractic */
  {
    slug: 'chiropractic-consultation',
    name: 'Chiropractic Consultation',
    category: 'chiropractic',
    tagline: 'A full assessment before anything is treated.',
    summary:
      'A structured first appointment with Dr. Candy Ellis covering history, movement assessment and orthopaedic testing, ending with a plan you actually understand.',
    duration: '45 minutes',
    featured: true,
    media: '/media/field-spruce.webp',
    intro: [
      'Every chiropractic relationship here starts with a consultation. Dr. Ellis takes a full history, assesses how you move, and runs the orthopaedic and neurological testing needed to understand what is actually driving your symptoms.',
      'You leave with an explanation in plain language and a recommended plan, including an honest view of what chiropractic care will and will not help with. If something needs a referral, you will be told.',
    ],
    benefits: [
      'A clear explanation of what is happening and why',
      'A treatment plan with a defined shape and endpoint',
      'Referral when another provider is the right answer',
      'Integrates directly with your recovery services',
    ],
    experience: [
      {
        title: 'History',
        body: 'What hurts, how long, what makes it worse, what you have already tried. This part takes real time.',
      },
      {
        title: 'Assessment',
        body: 'Movement screening, orthopaedic and neurological testing, and postural assessment.',
      },
      {
        title: 'The plan',
        body: 'Findings explained in language you can repeat to someone else, and a recommended course of care.',
      },
    ],
    bestFor: [
      'Persistent back, neck or joint pain',
      'Recurring headaches',
      'Reduced mobility',
      'Anyone starting chiropractic care',
    ],
    pairsWith: ['chiropractic-adjustments', 'spinal-decompression', 'dry-needling'],
  },
  {
    slug: 'chiropractic-adjustments',
    name: 'Chiropractic Adjustments',
    category: 'chiropractic',
    tagline: 'Precise, hands-on joint work.',
    summary:
      'Targeted adjustment of specific joints to restore movement and reduce pain, delivered with the technique and force appropriate to you rather than a single house style.',
    duration: '20 minutes',
    media: '/media/field-fern.webp',
    intro: [
      'An adjustment applies a controlled, specific force to a joint that is not moving as it should. The intent is to restore motion at that segment, which typically reduces pain and improves how the surrounding tissue behaves.',
      'Technique is matched to the person. Some people do well with traditional manual adjusting. Others are better served by low-force instrument-assisted or drop-table methods, and there is no expectation that you will be adjusted the same way as anyone else.',
    ],
    benefits: [
      'Restores movement at restricted joints',
      'Reduces pain and associated muscle guarding',
      'Techniques matched to comfort and clinical need',
      'Pairs well with heat and compression in the same visit',
    ],
    experience: [
      {
        title: 'Check first',
        body: 'A brief reassessment each visit. What is different since last time drives what gets treated.',
      },
      {
        title: 'The adjustment',
        body: 'Specific and quick. You will be told what is about to happen before it happens.',
      },
      {
        title: 'What to do next',
        body: 'Usually a small amount of homework. Movement, not a long list.',
      },
    ],
    bestFor: [
      'Back and neck pain',
      'Headaches with a neck component',
      'Stiffness and restricted range',
      'Ongoing maintenance care',
    ],
    pairsWith: ['dry-needling', 'normatec-compression', 'contrast-therapy'],
  },
  {
    slug: 'dry-needling',
    name: 'Dry Needling',
    category: 'chiropractic',
    tagline: 'Thin needles into tight, referring muscle.',
    summary:
      'A fine filament needle placed directly into a trigger point to release muscle tension and reduce referred pain. Different in intent from acupuncture and grounded in musculoskeletal anatomy.',
    duration: '25 minutes',
    media: '/media/field-moss.webp',
    intro: [
      'Dry needling uses a very fine needle placed into a taut band of muscle. The aim is a local twitch response, which is the muscle letting go, and the relief that follows is often disproportionate to how small the intervention feels.',
      'It is worth saying clearly: this is not acupuncture. Same tool, different reasoning. Dry needling targets specific musculoskeletal structures based on where your pain is coming from.',
    ],
    benefits: [
      'Releases trigger points that manual work cannot reach',
      'Often reduces referred pain patterns quickly',
      'Useful for stubborn, recurring tightness',
      'Works well alongside adjustments in the same visit',
    ],
    experience: [
      {
        title: 'Consent and explanation',
        body: 'What is being needled, why, and what it will feel like. You can decline any site.',
      },
      {
        title: 'Treatment',
        body: 'Needles are in place briefly. A deep ache or a twitch is normal and usually a good sign.',
      },
      {
        title: 'Afterwards',
        body: 'Some soreness for a day is common. Heat helps, and the sauna is right there.',
      },
    ],
    bestFor: [
      'Chronic muscle tightness',
      'Trigger points and referred pain',
      'Sports-related muscular pain',
      'Cases that have plateaued with manual therapy alone',
    ],
    pairsWith: ['chiropractic-adjustments', 'infrared-sauna', 'electrical-stimulation'],
  },
  {
    slug: 'spinal-decompression',
    name: 'Spinal Decompression',
    category: 'chiropractic',
    tagline: 'Gentle mechanical traction for the disc.',
    summary:
      'Computer-controlled traction that creates space between vertebrae, used for disc-related pain and nerve compression when that is what the assessment points to.',
    duration: '30 minutes',
    media: '/media/field-basalt.webp',
    intro: [
      'Decompression uses a table that applies slow, cyclical traction along the spine. The intent is to reduce pressure within the disc and create room where a nerve is being compressed.',
      'This is a targeted intervention rather than a general wellness service. It is recommended when the consultation points to a disc or nerve root problem, and it runs as a course of sessions rather than a one-off.',
    ],
    benefits: [
      'Reduces pressure on compressed spinal nerves',
      'Non-surgical option for disc-related pain',
      'Comfortable enough that people often fall asleep',
      'Progress is tracked across the course of care',
    ],
    experience: [
      {
        title: 'Positioned and harnessed',
        body: 'You stay clothed. A harness distributes the traction load comfortably.',
      },
      {
        title: 'Cycles of pull and release',
        body: 'Slow and gradual, never sudden. You hold a stop control the whole time.',
      },
      {
        title: 'A course, not a session',
        body: 'Decompression works cumulatively. Your plan will set out how many visits and over what period.',
      },
    ],
    bestFor: [
      'Disc-related back or neck pain',
      'Sciatica and nerve root compression',
      'Pain that travels down a limb',
      'Non-surgical management',
    ],
    pairsWith: ['chiropractic-adjustments', 'electrical-stimulation', 'normatec-compression'],
  },
  {
    slug: 'electrical-stimulation',
    name: 'Electrical Stimulation',
    category: 'chiropractic',
    tagline: 'Gentle current for pain and muscle guarding.',
    summary:
      'Low-level electrical current applied through surface electrodes to interrupt pain signalling and reduce protective muscle spasm around an injured area.',
    duration: '15 minutes',
    media: '/media/field-pine.webp',
    intro: [
      'Electrical stimulation delivers a controlled current through pads on the skin. Depending on the settings it can interrupt pain signalling or drive gentle muscle contraction to break a spasm cycle.',
      'It is most often used as a supporting service in the same visit as an adjustment or decompression, calming an area down enough that the primary treatment holds better.',
    ],
    benefits: [
      'Reduces acute pain and muscle guarding',
      'Comfortable and entirely passive',
      'Prepares tissue for hands-on work',
      'Short enough to add to any chiropractic visit',
    ],
    experience: [
      {
        title: 'Pads placed',
        body: 'Electrodes positioned around the treatment area.',
      },
      {
        title: 'Intensity set by you',
        body: 'Turned up until it feels like a strong tingle. It should never be uncomfortable.',
      },
      {
        title: 'Fifteen minutes',
        body: 'Often run while heat is applied, immediately before hands-on treatment.',
      },
    ],
    bestFor: [
      'Acute pain flare-ups',
      'Muscle spasm',
      'Post-injury care',
      'Adding to an adjustment visit',
    ],
    pairsWith: ['chiropractic-adjustments', 'therapeutic-ultrasound', 'dry-needling'],
  },
  {
    slug: 'therapeutic-ultrasound',
    name: 'Therapeutic Ultrasound',
    category: 'chiropractic',
    tagline: 'Sound waves into deep soft tissue.',
    summary:
      'High-frequency sound delivered through a handheld head to generate deep tissue warming and support healing in tendons, ligaments and muscle.',
    duration: '15 minutes',
    media: '/media/field-stone.webp',
    intro: [
      'Therapeutic ultrasound sends high-frequency sound waves into soft tissue, producing warming at a depth that a heat pack cannot reach. It is used to improve tissue extensibility before manual work and to support healing in slower-recovering structures.',
      'Like electrical stimulation, this is a supporting service. It is used when the tissue involved makes it the right tool, not as a default add-on.',
    ],
    benefits: [
      'Deep tissue warming beyond the reach of surface heat',
      'Supports healing in tendon and ligament injuries',
      'Improves tissue readiness for hands-on treatment',
      'Entirely painless',
    ],
    experience: [
      {
        title: 'Gel applied',
        body: 'A conductive gel lets the sound head make proper contact.',
      },
      {
        title: 'Slow, continuous movement',
        body: 'The head is kept moving over the area. You may feel mild warmth, or nothing at all.',
      },
      {
        title: 'Straight into treatment',
        body: 'Usually followed immediately by manual therapy while the tissue is warm.',
      },
    ],
    bestFor: [
      'Tendon and ligament injuries',
      'Scar tissue and adhesions',
      'Chronic soft tissue complaints',
      'Preparation for manual therapy',
    ],
    pairsWith: ['chiropractic-adjustments', 'electrical-stimulation', 'dry-needling'],
  },
];

/* ------------------------------------------------------------------ helpers */

export const byCategory = (category: ServiceCategory) =>
  services.filter((s) => s.category === category);

export const bySlug = (slug: string) => services.find((s) => s.slug === slug);

export const featured = () => services.filter((s) => s.featured);

export const displayName = (s: Service) => s.shortName ?? s.name;
