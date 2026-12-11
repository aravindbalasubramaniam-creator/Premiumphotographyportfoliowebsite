// Site-wide settings. Values marked PLACEHOLDER need Aravind's sign-off.
export const site = {
  name: 'Aravind Bala',
  // PLACEHOLDER: wordmark shown top of the menu. Brief used AravindBala.photo;
  // the recommended domain is aravindbala.com.au.
  wordmark: 'Aravind Bala',
  tagline: 'Editorial portraits, Sydney',
  location: 'Sydney, Australia',
  area: 'North West and Inner West Sydney',
  instagram: { handle: '@balatookaphoto', url: 'https://www.instagram.com/balatookaphoto/' },
  description:
    'Editorial portraits for creatives and small businesses in Sydney, plus family sessions. Photography by Aravind Bala.',
};

// Prices and inclusions from the go-to-market plan (12 Oct 2026).
export const offers = [
  {
    id: 'editorial',
    name: 'Editorial portraits',
    price: '$500',
    summary:
      'A styled portrait session, planned and shot like a magazine feature. We agree the look and the location first, then make a set of pictures that show who you are and what you do.',
    details: ['1.5 hours at one location', 'About 15 edited images', 'Delivered in an online gallery'],
  },
  {
    id: 'family',
    name: 'Family sessions',
    price: '$350',
    summary:
      'An unhurried session at home or somewhere that matters to you, made with the same eye for character and colour as the portrait work.',
    // PLACEHOLDER: family inclusions were a recommendation in the phase 1 kit, not yet confirmed.
    details: ['1 hour', 'About 10 edited images', 'Delivered in an online gallery'],
  },
];

// PLACEHOLDER: turnaround time is not decided.
export const turnaround = '[TURNAROUND]';
