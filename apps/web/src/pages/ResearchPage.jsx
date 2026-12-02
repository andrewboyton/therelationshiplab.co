import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import Cta from '@/components/Cta';
import { SITE, organizationJsonLd, breadcrumbJsonLd } from '@/lib/site';

const PAPERS = [
    { date: '2026', title: 'Placeholder: The R-Model — a unified systems framework for relational practice', type: 'White paper' },
    { date: '2025', title: 'Placeholder: Repair latency as a predictor of relationship stability', type: 'Peer-reviewed' },
    { date: '2025', title: 'Placeholder: Shared rhythm and team performance under pressure', type: 'Peer-reviewed' },
    { date: '2024', title: 'Placeholder: Self-system coherence and interpersonal outcomes', type: 'Peer-reviewed' },
];

export default function ResearchPage() {
    const trail = [
        { label: 'Home', to: '/' },
        { label: 'Research', to: '/research' },
    ];
    const title = `Research | ${SITE.name}`;
    const description = 'The research programme behind the R-Model — a synthesis of decades of relationship science, kept honest by ongoing study. Papers, white papers, and the evidence base.';

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/research`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE.url}/research`} siteName={SITE.name} />
            <JsonLd data={[organizationJsonLd(), breadcrumbJsonLd(trail)]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero
                    eyebrow="Research"
                    title="The evidence behind the R-Model"
                    lede="The framework is built on decades of observational relationship research — and kept honest by an ongoing research programme."
                />

                <section className="section">
                    <div className="mx-auto max-w-4xl px-5 md:px-8">
                        <Reveal>
                            <h2 className="font-display text-2xl font-bold text-brand-ink">The research programme</h2>
                            <p className="prose-rl mt-4">
                                Placeholder: the Relationship Lab’s research programme synthesises
                                decades of couples, family, and team research into the R-Model, and
                                tests the framework in practice. Our aim is a blueprint that is both
                                scientifically grounded and usable in the room.
                            </p>
                        </Reveal>

                        <div className="mt-12">
                            <h2 className="font-display text-2xl font-bold text-brand-ink">Selected work</h2>
                            <ul className="mt-6 divide-y divide-brand-silver/40 border-y border-brand-silver/40">
                                {PAPERS.map((p) => (
                                    <li key={p.title} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                                        <div>
                                            <p className="eyebrow text-brand-ash">{p.type} · {p.date}</p>
                                            <p className="mt-1 font-display text-lg font-bold leading-snug text-brand-ink">{p.title}</p>
                                        </div>
                                        <Link to="/research" className="shrink-0 text-sm font-semibold text-brand-pink hover:text-brand-red">
                                            Read <ArrowUpRight className="inline h-4 w-4" strokeWidth={2.2} />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-4 text-xs text-brand-ash">
                                Placeholder citations — final publications and links to be supplied.
                            </p>
                        </div>
                    </div>
                </section>

                <Cta
                    title="Bring the research into your work"
                    body="For professionals and organisations interested in the R-Model, book a consultation."
                    cta={{ label: 'Book a call', to: '/book' }}
                    variant="dark"
                />
            </main>
            <Footer />
        </div>
    );
}
