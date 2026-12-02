/**
 * sitemapData.js — single source of truth for the public routes of
 * The Relationship Lab. Consumed by:
 *   - src/pages/SitemapPage.jsx   (human-readable sitemap)
 *   - apps/web/public/sitemap.xml (machine-readable sitemap)
 *
 * MAINTENANCE: whenever a new public page or route is added to App.jsx,
 * add it here in the matching section AND append a <url> entry to
 * apps/web/public/sitemap.xml so the two stay in sync. Exclude utility
 * routes (404) and any private/placeholder-only routes that should not
 * be indexed.
 */

export const SITE_URL = 'https://therelationshiplab.co';

export const SITEMAP_SECTIONS = [
    {
        title: 'Home',
        color: 'text-brand-pink',
        links: [{ label: 'Home', path: '/', description: 'The Relationship Lab — where science meets art in building relationships.' }],
    },
    {
        title: 'The R-Model',
        color: 'text-brand-pink',
        links: [
            { label: 'R-Model Overview', path: '/r-model', description: 'The research-based blueprint for relationships.' },
            { label: 'Self', path: '/r-model/self', description: 'The first pillar — who you are in the relationship.' },
            { label: 'Other', path: '/r-model/other', description: 'The second pillar — understanding the other person.' },
            { label: 'Relationship', path: '/r-model/relationship', description: 'The third pillar — the relationship as its own entity.' },
            { label: 'Reciprocal Elements', path: '/r-model/reciprocal-elements', description: 'Care, Communication, Confrontation, Contract, Curiosity and their negatives.' },
        ],
    },
    {
        title: 'Services',
        color: 'text-brand-blue',
        links: [
            { label: 'Services Overview', path: '/services', description: 'Four tracks of relational-psychology work.' },
            { label: 'Individuals', path: '/services/individuals', description: 'One-to-one work grounded in the R-Model.' },
            { label: 'Couples', path: '/services/couples', description: 'Work for couples and co-parents.' },
            { label: 'Professionals', path: '/services/professionals', description: 'R-Model application for practising professionals.' },
            { label: 'Organisations', path: '/services/organisations', description: 'Teams, leaders, and workplace culture.' },
            { label: 'Assessment', path: '/assessment', description: 'The interactive R-Model assessment tool.' },
        ],
    },
    {
        title: 'Resources',
        color: 'text-brand-teal',
        links: [
            { label: 'Research', path: '/research', description: 'The research behind the R-Model.' },
            { label: 'Insights', path: '/insights', description: 'Articles and thinking from The Lab.' },
        ],
    },
    {
        title: 'The Lab',
        color: 'text-brand-teal',
        links: [
            { label: 'About', path: '/about', description: 'About the practice and the team.' },
            { label: 'Andrew Boyton', path: '/about/andrew-boyton', description: 'Profile of Andrew Boyton, founder of The Relationship Lab and creator of the R-Model.' },
            { label: 'Gemma Nice', path: '/about/gemma-nice', description: 'Editorial profile of collaborator Gemma Nice.' },
            { label: 'Accreditation', path: '/accreditation', description: 'R-Model certification and accreditation.' },
        ],
    },
    {
        title: 'Get in touch',
        color: 'text-brand-pink',
        links: [
            { label: 'Book a call', path: '/book', description: 'Book a confidential consultation.' },
            { label: 'Contact', path: '/contact', description: 'Contact the practice.' },
            { label: 'Sitemap', path: '/sitemap', description: 'A full index of every page on this site.' },
        ],
    },
];

/** Flat list of every public path — used to keep sitemap.xml in sync. */
export const ALL_PUBLIC_PATHS = SITEMAP_SECTIONS.flatMap((s) => s.links.map((l) => l.path));
