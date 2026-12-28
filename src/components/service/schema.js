const SITE = 'https://chdigitalsolutions.in'
const ORG = { '@id': `${SITE}/#organization` }

// The FAQ schema is built from the same list the page shows, so they always match.
export function serviceSchema({ path, name, serviceType, description, updated, faqs }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${SITE}${path}#webpage`, url: `${SITE}${path}`, name, dateModified: updated, publisher: ORG },
      { '@type': 'Service', name, serviceType, provider: ORG, areaServed: { '@type': 'City', name: 'Mumbai' }, description },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  }
}
