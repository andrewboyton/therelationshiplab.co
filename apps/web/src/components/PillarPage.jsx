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
import { PILLAR_CONTENT, PILLAR_ORDER } from '@/lib/pillars';
import { SITE, serviceJsonLd, breadcrumbJsonLd } from '@/lib/site';

const COLOR = {
    'brand-teal': { text: 'text-brand-teal', soft: 'bg-brand-teal/10', dot: 'bg-brand-teal' },
    'brand-blue': { text: 'text-brand-blue', soft: 'bg-brand-blue/10', dot: 'bg-brand-blue' },
    'brand-pink': { text: 'text-brand-pink', soft: 'bg-brand-pink/10', dot: 'bg-brand-pink' },
};

/**
 * PillarPage — shared template for the Self / Other / Relationship sub-pages.
 * Identical structure, breadcrumbing, and motif usage across all three.
 */
export default function PillarPage({ pillarKey }) {
    const p = PILLAR_CONTENT[pillarKey];
    const c = COLOR[p.color];
    const idx = PILLAR_ORDER.indexOf(pillarKey);
    const next = PILLAR_ORDER[(idx + 1) % PILLAR_ORDER.length];
    const nextP = PILLAR_CONTENT[next];
    const nextC = COLOR[nextP.color];

    const trail = [
        { label: 'Home', to: '/' },
        { label: 'The R-Model', to: '/r-model' },
        { label: p.name, to: `/r-model/${p.key}` },
    ];

    const title = `${p.name} — The R-Model | ${SITE.name}`;
    const description = `${p.headline}: ${p.lede}`;

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/r-model/${p.key}`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE.url}/r-model/${p.key}`} siteName={SITE.name} />
            <JsonLd data={[serviceJsonLd({ name: `${p.name} — R-Model pillar`, description, path: `/r-model/${p.key}`, serviceType: 'Relational psychology framework' }), breadcrumbJsonLd(trail)]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero
                    eyebrow={`The R-Model · Pillar ${idx + 1} of 3`}
                    title={p.name}
                    lede={p.lede}
                />

                <section className="section">
                    <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_360px]">
                        <div>
                            <p className={`font-display text-2xl font-bold ${c.text}`}>{p.headline}</p>
                            <div className="mt-8 space-y-10">
                                {p.sections.map((s) => (
                                    <Reveal key={s.h}>
                                        <div className="flex gap-4">
                                            <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${c.dot}`} />
                                            <div>
                                                <h2 className="font-display text-xl font-bold text-brand-ink">{s.h}</h2>
                                                <p className="mt-2 leading-relaxed text-brand-ink/75">{s.body}</p>
                                            </div>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>

                            <div className="mt-12 rounded-xl border border-brand-silver/40 bg-white p-7">
                                <h3 className="font-display text-lg font-bold text-brand-ink">What this pillar strengthens</h3>
                                <ul className="mt-4 space-y-3">
                                    {p.outcomes.map((o) => (
                                        <li key={o} className="flex gap-3 text-sm text-brand-ink/75">
                                            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${c.text}`} strokeWidth={3} />
                                            {o}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <aside className="lg:sticky lg:top-24 lg:self-start">
                            <div className="rounded-xl border border-brand-silver/40 bg-white p-6">
                                <PillarMotif active={pillarKey} />
                                <p className="mt-4 text-center text-xs text-brand-ash">
                                    The {p.name} pillar within the R-Model.
                                </p>
                            </div>
                            <div className="mt-5 rounded-xl bg-brand-ink p-6 text-white">
                                <p className="text-sm text-white/75">Where does the {p.name} pillar sit for you?</p>
                                <Link to="/assessment" className="btn-primary mt-4 w-full">
                                    Take the Assessment
                                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                                </Link>
                            </div>
                        </aside>
                    </div>
                </section>

                {/* Next pillar */}
                <section className="border-t border-brand-silver/30 bg-white">
                    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 md:flex-row md:items-center md:px-8">
                        <Link to="/r-model" className="btn-ghost">
                            <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
                            Back to the R-Model
                        </Link>
                        <Link to={`/r-model/${next}`} className="group flex items-center gap-4">
                            <div className="text-right">
                                <p className="eyebrow text-brand-ash">Next pillar</p>
                                <p className={`font-display text-xl font-bold ${nextC.text}`}>{nextP.name}</p>
                            </div>
                            <span className={`flex h-11 w-11 items-center justify-center rounded-full ${nextC.soft} ${nextC.text} transition-transform group-hover:translate-x-1`}>
                                <ArrowRight className="h-5 w-5" strokeWidth={2.2} />
                            </span>
                        </Link>
                    </div>
                </section>

                <Cta
                    title="Work on your relationship with the R-Model"
                    body="Book a confidential consultation to apply this pillar to your situation."
                    cta={{ label: 'Book a call', to: '/book' }}
                />
            </main>
            <Footer />
        </div>
    );
}
