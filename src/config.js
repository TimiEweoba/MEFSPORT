/**
 * MEFSPORTS – Central Configuration
 *
 * Replace the placeholder values below with actual URLs and contact details
 * before going live. All site-wide links and contact information are managed here.
 */

export const config = {
  brand: {
    name: 'MEFSPORTS',
    tagline: 'Football. Culture. Community.',
    description:
      `Nigeria's fastest-growing football media community. Stories, matchday moments and the culture that brings us together.`,
    foundedYear: 2020,
    whatsappFollowers: '77K+',
  },

  // ── WhatsApp ───────────────────────────────────────────────────────────────
  // Replace with actual WhatsApp links
  whatsapp: {
    channelUrl: 'https://whatsapp.com/channel/REPLACE_WITH_ACTUAL_CHANNEL_ID',
    businessUrl: 'https://wa.me/REPLACE_WITH_ACTUAL_PHONE_NUMBER',
    storeEnquiryUrl: 'https://wa.me/REPLACE_WITH_ACTUAL_PHONE_NUMBER?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20MEF%20Store%20products.',
    partnershipUrl: 'https://wa.me/REPLACE_WITH_ACTUAL_PHONE_NUMBER?text=Hello%2C%20I%27m%20interested%20in%20an%20advertising%20or%20partnership%20opportunity%20with%20MEFSPORTS.',
  },

  // ── Social Media ───────────────────────────────────────────────────────────
  // Replace with actual social media profile URLs
  socials: {
    instagram: 'https://instagram.com/REPLACE_WITH_HANDLE',
    twitter: 'https://x.com/REPLACE_WITH_HANDLE',
    tiktok: 'https://tiktok.com/@REPLACE_WITH_HANDLE',
    youtube: 'https://youtube.com/@REPLACE_WITH_HANDLE',
    facebook: 'https://facebook.com/REPLACE_WITH_PAGE',
  },

  // ── Contact ────────────────────────────────────────────────────────────────
  contact: {
    email: 'hello@mefsports.com', // Replace with actual email
    partnershipEmail: 'partnerships@mefsports.com', // Replace with actual email
  },

  // ── Navigation ─────────────────────────────────────────────────────────────
  nav: [
    { label: 'Home', href: '#home' },
    { label: 'News', href: '#stories' },
    { label: 'Football', href: '#stories' },
    { label: 'Match Centre', href: '#match-centre' },
    { label: 'MEF Store', href: '#mef-store' },
    { label: 'Advertise With Us', href: '#advertising' },
    { label: 'About', href: '#community' },
  ],
};
