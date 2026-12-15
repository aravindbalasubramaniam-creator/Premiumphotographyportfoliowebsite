// Site-wide settings. Values marked PLACEHOLDER need Aravind's sign-off.
export const site = {
  name: 'Aravind Bala',
  // Wordmark shown top of the menu, confirmed by Aravind 15 Dec 2026.
  wordmark: 'ARAVIND BALA',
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
    // No session length shown: Aravind said time varies (15 Dec 2026).
    // PLACEHOLDER: the image count is still a recommendation, not yet confirmed.
    details: ['About 10 edited images', 'Delivered in an online gallery'],
  },
];

// Turnaround time: left blank on purpose for now. The Services page hides the line while it is empty.
export const turnaround = '';
