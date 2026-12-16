// One source of truth for the business's name, contact details, pages and service area.
// Keep these identical to the Google Business Profile and every directory listing:
// local search rewards a consistent name, phone and area everywhere they appear.
export const business = {
  name: 'Valley Forge Landscape Design',
  url: 'https://www.vflandscapedesign.com',
  owner: 'Matt McWeeny',
  phone: '610-930-3462',
  phoneE164: '+16109303462',
  email: 'matt@vflandscapedesign.com',
  region: 'PA',
  // Center of the service area (Malvern, PA 19355), for structured data.
  geo: { latitude: 40.0362, longitude: -75.5138 },
  towns: [
    'West Chester',
    'Malvern',
    'Paoli',
    'Berwyn',
    'Devon',
    'Wayne',
    'Villanova',
    'Bryn Mawr',
    'Haverford',
    'Newtown Square',
    'Exton',
  ],
  counties: ['Chester County', 'Delaware County', 'Montgomery County'],
} as const;

// Main navigation, in the order of Matt's site map. The last item is styled as a button.
export const nav = [
  { label: 'Landscape Design', href: '/landscape-design' },
  { label: 'Plantings', href: '/plantings' },
  { label: 'Stonework', href: '/stonework' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'Our Philosophy', href: '/philosophy' },
  { label: 'Book a Consultation', href: '/book-a-consultation' },
] as const;

// Services, grouped by page. Used on the pages, the home page summary and the structured data.
export const services = {
  design: {
    name: 'Landscape Design',
    href: '/landscape-design',
    summary:
      'Master plans, planting design and stonework planned together, so every part of the property supports the others.',
    items: [
      {
        name: 'Consultation and site walk',
        description:
          'Walk your property with our Master Designer, share your preferences, and begin to see your vision come to life.',
      },
      {
        name: 'Landscape master plans',
        description:
          'A complete plan for the property, drawn to scale, with your lifestyle in mind (as well as sunlight, soil, and drainage).',
      },
      {
        name: 'Planting design',
        description:
          'Plant palettes selected for year-round interest, your property conditions and the level of care you want to give.',
      },
      {
        name: 'Stone and hardscape design',
        description:
          'Patios, walls, walkways and steps carefully placed to fit the property and make your garden pop.',
      },
      {
        name: 'Garden renovation',
        description:
          'For established gardens that have grown tired or crowded: we edit, consolidate and replant so the bones show again.',
      },
      {
        name: 'Fencing and privacy screens',
        description:
          'Your yard should feel like a retreat, not a fishbowl. Our fencing and privacy screens give you the space to relax, entertain and unwind without an audience.',
      },
    ],
  },
  plantings: {
    name: 'Plantings',
    href: '/plantings',
    summary:
      'Perennial borders, native and pollinator gardens, trees and screening, each plant chosen and placed for its conditions.',
    items: [
      {
        name: 'Perennial gardens and borders',
        description:
          'Layered beds that bloom in waves from spring into fall, with structure that still looks clean in winter.',
      },
      {
        name: 'Native and pollinator gardens',
        description:
          'Plantings built on species native to southeastern Pennsylvania, which feed bees, butterflies and birds and adapt to local soil.',
      },
      {
        name: 'Trees and specimen plantings',
        description:
          'A single Japanese maple or a grove of native trees, sited for scale, shade and the long view.',
      },
      {
        name: 'Shrubs, hedges and privacy screening',
        description:
          'Evergreen and flowering screens that give you privacy without a wall of one plant.',
      },
      {
        name: 'Deer protection',
        description: 'Fencing and deer repellent help ensure your plants don’t become food.',
      },
      {
        name: 'Garden refresh and seasonal care',
        description:
          'Spring and fall cleanups, pruning, edging, mulch, and fresh soil that prepare your beds for the season ahead.',
      },
    ],
  },
  stonework: {
    name: 'Stonework',
    href: '/stonework',
    summary:
      'Bluestone patios, natural stone walls, walkways and steps, set on a proper base to stay level and tight for decades.',
    items: [
      {
        name: 'Patios',
        description:
          'Pennsylvania bluestone and natural flagstone, laid on a properly prepared base so it stays flat and drains well.',
      },
      {
        name: 'Walkways',
        description:
          'Paths that effortlessly lead you through your outdoor living space and provide access to garden beds.',
      },
      {
        name: 'Stone walls',
        description:
          'Freestanding garden walls and retaining walls that hold a slope, edge a terrace or give a garden its structure.',
      },
      {
        name: 'Steps',
        description:
          'Make every entrance memorable. Steps that make slopes easy to walk and give your yard a polished, finished look.',
      },
      {
        name: 'Stone edging',
        description:
          'Crisp, lasting edges that keep beds defined and turn an ordinary border into a finished one.',
      },
    ],
  },
} as const;
