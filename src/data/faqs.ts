/* ==========================================================================
   Frequently asked questions, grouped. Rendered on /first-visit/ as an
   accordion and emitted as FAQPage structured data for search results.

   Review every answer with Dr. Ellis before launch, particularly the medical
   screening and contraindication wording.
   ========================================================================== */

export type Faq = { q: string; a: string };
export type FaqGroup = { title: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    title: 'Before you arrive',
    items: [
      {
        q: 'Do I need any experience with cold or sauna?',
        a: 'No. Most people arrive having never done either properly. Your first visit includes a walkthrough of the space and the technique, and the pacing is set by you. Nobody is timed against anyone else.',
      },
      {
        q: 'What should I bring?',
        a: 'Swimwear if you are using the sauna, plunge or contrast therapy. Comfortable loose clothing for compression, sound therapy and chiropractic care. Towels, water and toiletries are provided.',
      },
      {
        q: 'How early should I get there?',
        a: 'Fifteen minutes before your first appointment so you have time to complete intake forms and be shown around without rushing. Ten minutes is plenty after that.',
      },
      {
        q: 'Should I eat beforehand?',
        a: 'Something light an hour or two before is ideal. A heavy meal immediately before heat or cold is uncomfortable, and arriving completely empty is worse. Hydrate properly during the day rather than drinking a litre in the car park.',
      },
    ],
  },
  {
    title: 'During your session',
    items: [
      {
        q: 'How cold is the plunge, and how long do I have to stay in?',
        a: 'The plunge is held in the range most of the research uses, and exposures are short by design. Two to three minutes is a full session for most people, and less than that on a first visit is completely normal. You can get out at any point.',
      },
      {
        q: 'Will someone be with me?',
        a: 'For cold plunge and contrast therapy, yes. Someone guides your first sessions and stays in the room. Sauna, compression, light and sound therapies are private, with a member of the team nearby.',
      },
      {
        q: 'Can I combine services in one visit?',
        a: 'That is how most people use the studio. Sauna into plunge, compression after a chiropractic visit, red light onto the end of anything. We will help you sequence it so the order actually makes sense.',
      },
      {
        q: 'What if I do not like it?',
        a: 'Tell us and we will stop. Every service can be ended at any point, and there is no version of this where you are talked into staying in cold water you want to get out of.',
      },
    ],
  },
  {
    title: 'Chiropractic care',
    items: [
      {
        q: 'Who provides chiropractic care at The Reset Studio?',
        a: 'Chiropractic services are provided by Dr. Candy Ellis through Dr. Candy, LLC, an independent professional practice operating within the studio. You book through us and experience one visit, and the clinical care is delivered under her licence.',
      },
      {
        q: 'Do I need a chiropractic consultation before being adjusted?',
        a: 'Yes. Every chiropractic relationship starts with a full consultation covering history, movement assessment and orthopaedic testing. Treatment follows an assessment, never precedes it.',
      },
      {
        q: 'Do you take insurance?',
        a: 'Insurance participation is confirmed at the time of booking. Contact us with your plan details before your first appointment and we will tell you exactly what applies.',
      },
      {
        q: 'What if chiropractic is not the right answer for my problem?',
        a: 'You will be told, and referred. An honest assessment that sends you elsewhere is a better outcome than a course of care that was never going to help.',
      },
    ],
  },
  {
    title: 'Health and safety',
    items: [
      {
        q: 'Are there conditions that would rule these services out?',
        a: 'Some, yes. Pregnancy, cardiovascular conditions, uncontrolled blood pressure, certain medications, recent surgery and a small number of other circumstances affect whether heat, cold or compression are appropriate. Our intake form asks about all of it, and we will talk it through with you rather than leaving you to guess.',
      },
      {
        q: 'Should I check with my doctor first?',
        a: 'If you are managing an ongoing medical condition, are pregnant, or are unsure, yes. We are glad to speak with your provider about what a session involves.',
      },
      {
        q: 'How is the plunge water kept clean?',
        a: 'Continuous filtration and sanitation, with water quality tested and logged daily. The plunge is a shared amenity and is treated with the standards that implies.',
      },
      {
        q: 'Is there an age minimum?',
        a: 'Eighteen for independent booking. Younger clients can be seen with a parent or guardian present and, where relevant, appropriate clinical clearance.',
      },
    ],
  },
  {
    title: 'Booking and memberships',
    items: [
      {
        q: 'How do I book?',
        a: 'Online through the booking link on any page, or by calling the studio. First visits are best booked by phone so we can put you in the right service.',
      },
      {
        q: 'What is your cancellation policy?',
        a: 'Twenty-four hours notice to change or cancel without charge. Late cancellations and missed appointments are charged in full, which is what keeps prime slots available to people who want them.',
      },
      {
        q: 'Can I pause a membership?',
        a: 'Yes. Memberships can be paused for a defined period for travel, illness or injury. Ask at the desk or by email and we will handle it.',
      },
      {
        q: 'Do sessions expire?',
        a: 'Membership sessions roll over for thirty days. Package sessions have a longer window, confirmed at purchase.',
      },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.items);
