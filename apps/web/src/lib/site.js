/**
 * site.js — shared brand/organisation constants and schema.org JSON-LD
 * builders. One source of truth for structured data across every page.
 *
 * NOTE: contact details, booking URL, and social profiles are placeholders
 * pending the client's confirmed information.
 */
export const SITE = {
    name: 'The Relationship Lab',
    url: 'https://therelationshiplab.co',
    tagline: 'Where Science Meets Art in Building Relationships.',
    description:
        'A relational-psychology consultancy built on the R-Model — a research-based blueprint for the most complex thing people build together. Work with individuals, couples & co-parents, and organisations.',
    email: 'hello@therelationshiplab.co', // placeholder
    phone: '+44 (0)20 0000 0000', // placeholder
    address: {
        streetAddress: '—', // placeholder
        addressLocality: 'London',
        addressCountry: 'GB',
    },
    social: ['https://twitter.com/therelationshiplab', 'https://www.linkedin.com/company/therelationshiplab'], // placeholders
};

export function organizationJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE.name,
        url: SITE.url,
        slogan: SITE.tagline,
        description: SITE.description,
        email: SITE.email,
        sameAs: SITE.social,
    };
}

export function serviceJsonLd({ name, description, path, serviceType, area = 'Individuals, Couples, Organisations' }) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name,
        description,
        serviceType,
        provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        areaServed: 'Global',
        url: `${SITE.url}${path}`,
    };
}

export function faqJsonLd(faqs) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };
}

export function articleJsonLd({ title, description, path, datePublished, author = SITE.name }) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        author: { '@type': 'Organization', name: author },
        publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        datePublished,
        mainEntityOfPage: `${SITE.url}${path}`,
    };
}

export function breadcrumbJsonLd(trail) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.label,
            item: `${SITE.url}${c.to}`,
        })),
    };
}
