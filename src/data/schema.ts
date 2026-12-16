import { business } from './business';

// A Service node for a service page, tied to the business by @id.
export function serviceSchema(name: string, description: string, path: string) {
  const url = `${business.url}${path}`;
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    description,
    url,
    provider: { '@id': `${business.url}/#business` },
    areaServed: business.towns.map((town) => ({ '@type': 'City', name: `${town}, ${business.region}` })),
  };
}
