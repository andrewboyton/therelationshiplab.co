import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import PillarMotif from '@/components/PillarMotif';
import Cta from '@/components/Cta';
import { SERVICES, SERVICE_ORDER } from '@/lib/services';
import { SITE, serviceJsonLd, breadcrumbJsonLd } from '@/lib/site';

const COLOR = {
    'brand-teal': { text: 'text-brand-teal', soft: 'bg-brand-teal/10', dot: 'bg-brand-teal' },
    'brand-blue': { text: 'text-brand-blue', soft: 'bg-brand-blue/10', dot: 'bg-brand-blue' },
    'brand-pink': { text: 'text-brand-pink', soft: 'bg-brand-pink/10', dot: 'bg-brand-pink' },
};

/**
 * ServicePage — shared template for the three service tracks. Identical
 * structure, breadcrumbing, and pillar-motif usage across all three.
 */
export default function ServicePage({ serviceKey }) {
    const s = SERVICES[serviceKey];
    const c = COLOR[s.color];
    const idx = SERVICE_ORDER.indexOf(serviceKey);
    const next = SERVICE_ORDER[(idx + 1) % SERVICE_ORDER.length];
    const nextS = SERVICES[next];
    const nextC = COLOR[nextS.color];

    const trail = [
        { label: 'Home', to: '/' },
        { label: 'Services', to: '/services' },
        { label: s.name, to: `/services/${s.key}` },
    ];

    const title = `${s.name} — Services | ${SITE.name}`;
    const description = `${s.lede}`;

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/services/${s.key}`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE.url}/services/${s.key}`} siteName={SITE.name} />
            <JsonLd data={[serviceJsonLd({ name: s.name, description, path: `/services/${s.key}`, serviceType: s.name }), breadcrumbJsonLd(trail)]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero eyebrow={s.eyebrow} title={s.name} lede={s.lede}>
                    <Link to="/book" className="btn-primary">
                        Book a call
                        <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                    </Link>
                </PageHero>

                <section className="section">
                    <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_360px]">
                        <div>
                            <div className="space-y-8">
                                <Reveal>
                                    <h2 className="font-display text-2xl font-bold text-brand-ink">Who this is for</h2>
                                    <p className="mt-2 leading-relaxed text-brand-ink/75">{s.forWhom}</p>
                                </Reveal>
                                <Reveal>
                                    <h2 className="font-display text-2xl font-bold text-brand-ink">What’s included</h2>
                                    <ul className="mt-4 space-y-3">
                                        {s.includes.map((it) => (
                                            <li key={it} className="flex gap-3 text-sm text-brand-ink/75">
                                                <Check className={`mt-0.5 h-4 w-4 shrink-0 ${c.text}`} strokeWidth={3} />
                                                {it}
                                            </li>
                                        ))}
                                    </ul>
                                </Reveal>
                                <Reveal>
                                    <h2 className="font-display text-2xl font-bold text-brand-ink">Format</h2>
                                    <p className="mt-2 leading-relaxed text-brand-ink/75">{s.format}</p>
                                </Reveal>
                                <Reveal>
                                    <div className="rounded-xl border border-brand-silver/40 bg-white p-6">
                                        <p className="eyebrow text-brand-ash">Investment</p>
                                        <p className="font-display mt-2 text-xl font-bold text-brand-ink">{s.pricing}</p>
                                        <p className="mt-1 text-xs text-brand-ash">Final pricing and packages to be confirmed.</p>
                                    </div>
                                </Reveal>
                            </div>
                        </div>

                        <aside className="lg:sticky lg:top-24 lg:self-start">
                            <div className="rounded-xl border border-brand-silver/40 bg-white p-6">
                                <PillarMotif active={s.pillar} />
                                <p className="mt-4 text-center text-xs text-brand-ash">
                                    This track targets the {s.pillar === 'self' ? 'Self' : s.pillar === 'other' ? 'Other' : 'Relationship'} pillar.
                                </p>
                            </div>
                            <div className="mt-5 rounded-xl bg-brand-ink p-6 text-white">
                                <p className="text-sm text-white/75">Not sure which track is right?</p>
                                <Link to="/assessment" className="btn-primary mt-4 w-full">
                                    Take the Assessment
                                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                                </Link>
                            </div>
                        </aside>
                    </div>
                </section>

                <section className="border-t border-brand-silver/30 bg-white">
                    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 md:flex-row md:items-center md:px-8">
                        <Link to="/services" className="btn-ghost">
                            <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
                            All services
                        </Link>
                        <Link to={`/services/${next}`} className="group flex items-center gap-4">
                            <div className="text-right">
                                <p className="eyebrow text-brand-ash">Next track</p>
                                <p className={`font-display text-xl font-bold ${nextC.text}`}>{nextS.name}</p>
                            </div>
                            <span className={`flex h-11 w-11 items-center justify-center rounded-full ${nextC.soft} ${nextC.text} transition-transform group-hover:translate-x-1`}>
                                <ArrowRight className="h-5 w-5" strokeWidth={2.2} />
                            </span>
                        </Link>
                    </div>
                </section>

                <Cta
                    title={`Talk through whether ${s.name} is right for you`}
                    body="Book a confidential, no-obligation consultation with the Relationship Lab."
                    cta={{ label: 'Book a call', to: '/book' }}
                />
            </main>
            <Footer />
        </div>
    );
}
