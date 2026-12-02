import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import PillarMotif from '@/components/PillarMotif';
import PillarGrid from '@/components/PillarGrid';
import Cta from '@/components/Cta';
import { SITE, organizationJsonLd, breadcrumbJsonLd } from '@/lib/site';

export default function RModelPage() {
    const trail = [
        { label: 'Home', to: '/' },
        { label: 'The R-Model', to: '/r-model' },
    ];
    const title = `The R-Model — The Framework | ${SITE.name}`;
    const description = 'The R-Model is the Relationship Lab’s blueprint for building relationships well — three interlocking systems: Self, Other, and Relationship. The same framework for individuals, couples, and organisations.';

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/r-model`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE.url}/r-model`} siteName={SITE.name} />
            <JsonLd data={[organizationJsonLd(), breadcrumbJsonLd(trail)]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero
                    eyebrow="The framework"
                    title="The R-Model"
                    lede="A single, research-based blueprint for the most complex thing people build together — three interlocking systems that describe how any relationship is built, and where it can be strengthened."
                >
                    <Link to="/assessment" className="btn-primary">
                        Take the Assessment
                        <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                    </Link>
                </PageHero>

                {/* Overview + motif */}
                <section className="section">
                    <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                        <Reveal>
                            <p className="prose-rl">
                                The R-Model treats every relationship as a system made of three
                                interlocking parts. The <strong className="text-brand-teal">Self</strong> system
                                is the internal one — awareness, regulation, narrative. The{' '}
                                <strong className="text-brand-blue">Other</strong> system is the interpersonal
                                one — attunement, communication, repair. The{' '}
                                <strong className="text-brand-pink">Relationship</strong> system is the shared
                                architecture — structure, rhythm, shared meaning.
                            </p>
                            <p className="prose-rl mt-4">
                                The same three systems describe a person’s relationship with themselves,
                                a couple, a co-parenting relationship, and a team. That is what makes the
                                R-Model one framework rather than three separate programmes.
                            </p>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <div className="rounded-2xl border border-brand-silver/40 bg-white p-8">
                                <PillarMotif />
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* The three pillars */}
                <section className="section bg-white">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <Reveal className="max-w-3xl">
                            <p className="eyebrow text-brand-pink">The three pillars</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                Three systems, one relationship
                            </h2>
                        </Reveal>
                        <div className="mt-12">
                            <PillarGrid />
                        </div>
                    </div>
                </section>

                {/* How it works */}
                <section className="section">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <Reveal className="max-w-3xl">
                            <p className="eyebrow text-brand-blue">How the framework is applied</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                From blueprint to practice
                            </h2>
                        </Reveal>
                        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-brand-silver/40 bg-brand-silver/40 md:grid-cols-3">
                            {[
                                { n: '01', h: 'Assess', b: 'Placeholder: the R-Model Assessment maps the three systems and identifies the leverage point.' },
                                { n: '02', h: 'Target', b: 'Placeholder: a focused track is recommended — individual, couples, or organisational work.' },
                                { n: '03', h: 'Build', b: 'Placeholder: structured sessions strengthen the targeted system, with measurable progress.' },
                            ].map((s) => (
                                <div key={s.n} className="bg-white p-8">
                                    <p className="font-display text-2xl font-bold text-brand-pink">{s.n}</p>
                                    <h3 className="font-display mt-3 text-lg font-bold text-brand-ink">{s.h}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">{s.b}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <Cta
                    title="See where the R-Model points you"
                    body="The Assessment takes under three minutes and maps your relationship to the three pillars."
                    cta={{ label: 'Take the Assessment', to: '/assessment' }}
                    variant="dark"
                />
            </main>
            <Footer />
        </div>
    );
}
