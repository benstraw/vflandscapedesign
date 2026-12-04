// One source of truth for the business's name, contact details and service area.
// Keep these identical to the Google Business Profile and every directory listing:
// local search rewards a consistent name, phone and area everywhere they appear.
export const business = {
  name: 'Valley Forge Landscape Design',
  url: 'https://www.vflandscapedesign.com',
  owner: 'Matt McWeeny',
  phone: '(610) 930-3462',
  phoneE164: '+16109303462',
  email: 'matt@vflandscapedesign.com',
  region: 'PA',
  // Center of the service area (Malvern, PA 19355), for the map and structured data.
  geo: { latitude: 40.0362, longitude: -75.5138 },
  towns: [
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
  services: [
    { name: 'Landscape Design', description: 'Custom design plans tailored to your property and lifestyle.' },
    { name: 'Hardscaping', description: 'Patios, walkways, retaining walls, and outdoor living spaces built to last.' },
    { name: 'Lawn Care & Maintenance', description: 'Seasonal programs to keep your property looking immaculate year-round.' },
    { name: 'Planting & Garden Design', description: 'Curated plant selections for year-round color and texture.' },
    { name: 'Irrigation Systems', description: 'Efficient, smart irrigation designed to protect your investment.' },
    { name: 'Seasonal Cleanup', description: 'Spring and fall programs to prepare your landscape for every season.' },
  ],
} as const;
