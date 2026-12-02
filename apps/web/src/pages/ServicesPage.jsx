import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowUpRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import Cta from '@/components/Cta';
import { SERVICES, SERVICE_ORDER } from '@/lib/services';
import { SITE, organizationJsonLd, breadcrumbJsonLd } from '@/lib/site';

const COLOR = {
    'brand-teal': { text: 'text-brand-teal', soft: 'bg-brand-teal/10' },
    'brand-blue': { text: 'text-brand-blue', soft: 'bg-brand-blue/10' },
    'brand-pink': { text: 'text-brand-pink', soft: 'bg-brand-pink/10' },
};

export default function ServicesPage() {
    const trail = [
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/services' },
    ];
    const title = `Services | ${SITE.name}`;
    const description = 'The Relationship Lab serves four audiences through one framework — the R-Model. Individual relational work, couples, professionals, and organisational relational leadership.';

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/services`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE.url}/services`} siteName={SITE.name} />
            <JsonLd data={[organizationJsonLd(), breadcrumbJsonLd(trail)]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero
                    eyebrow="Services"
                    title="One framework, four audiences"
                    lede="The R-Model is applied through four tracks — each targeting the system where the leverage is greatest for that audience."
                />

                <section className="section">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {SERVICE_ORDER.map((key, i) => {
                                const s = SERVICES[key];
                                const c = COLOR[s.color];
                                return (
                                    <Reveal key={key} delay={i * 0.08}>
                                        <Link to={`/services/${key}`} className="card-rl group flex h-full flex-col transition-all hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(35,44,52,0.08)]">
                                            <span className={`eyebrow ${c.text}`}>{s.eyebrow}</span>
                                            <h2 className="font-display mt-3 text-2xl font-bold leading-snug text-brand-ink">{s.name}</h2>
                                            <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-ink/70">{s.lede}</p>
                                            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink group-hover:text-brand-pink">
                                                Explore the track
                                                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                                            </span>
                                        </Link>
                                    </Reveal>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <Cta
                    title="Not sure which track fits?"
                    body="The R-Model Assessment maps your situation to the right track in under three minutes."
                    cta={{ label: 'Take the Assessment', to: '/assessment' }}
                    variant="dark"
                />
            </main>
            <Footer />
        </div>
    );
}
