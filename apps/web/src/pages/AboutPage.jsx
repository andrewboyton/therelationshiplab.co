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
import Cta from '@/components/Cta';
import { SITE, organizationJsonLd, breadcrumbJsonLd } from '@/lib/site';
import { TEAM } from '@/lib/team';

const VALUES = [
    { h: 'Science, then art', b: 'Placeholder: every recommendation traces back to evidence — then meets the craft of a real relationship in the room.' },
    { h: 'One framework', b: 'Placeholder: the same R-Model for individuals, couples, and organisations. No separate gospel per audience.' },
    { h: 'Relationships as systems', b: 'Placeholder: we treat relationships as systems that can be understood, measured, and built deliberately.' },
    { h: 'Privacy by default', b: 'Placeholder: GDPR-compliant, anonymous wherever possible, never sold or shared without explicit choice.' },
];

export default function AboutPage() {
    const trail = [
        { label: 'Home', to: '/' },
        { label: 'About', to: '/about' },
    ];
    const title = `About | ${SITE.name}`;
    const description = 'The Relationship Lab is a relational-psychology consultancy built on the R-Model. About our approach, our values, and the team.';

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/about`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE.url}/about`} siteName={SITE.name} />
            <JsonLd data={[organizationJsonLd(), breadcrumbJsonLd(trail)]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero
                    eyebrow="About"
                    title="A research institute, with a consultancy’s discipline"
                    lede="The Relationship Lab exists to make relationship science usable — a blueprint for the most complex thing people build together."
                />

                <section className="section">
                    <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                        <Reveal>
                            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-brand-ink md:text-4xl">
                                Where science meets art
                            </h2>
                            <p className="prose-rl mt-5">
                                Placeholder: the Relationship Lab was founded on a simple conviction —
                                that relationships are systems, and that systems can be built well. We
                                bring the rigour of a research institute and the discipline of a
                                management consultancy to the work of connection.
                            </p>
                            <p className="prose-rl mt-4">
                                Placeholder: our team combines relational-psychology researchers and
                                experienced practitioners. The R-Model is the bridge between them —
                                and between the lab and the room.
                            </p>
                            <p className="prose-rl mt-4">
                                The Relationship Lab was founded by{' '}
                                <Link
                                    to="/about/andrew-boyton"
                                    className="font-semibold text-brand-pink underline decoration-brand-pink/40 underline-offset-2 hover:decoration-brand-pink"
                                >
                                    Andrew Boyton
                                </Link>
                                , creator of the R-Model.
                            </p>
                            <Link to="/r-model" className="btn-outline mt-8">
                                Understand the R-Model
                                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                            </Link>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <div className="rounded-2xl border border-brand-silver/40 bg-white p-8">
                                <PillarMotif />
                            </div>
                        </Reveal>
                    </div>
                </section>

                <section className="section bg-white">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <Reveal className="max-w-3xl">
                            <p className="eyebrow text-brand-pink">What we hold to</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                Our values
                            </h2>
                        </Reveal>
                        <div className="mt-10 grid gap-5 sm:grid-cols-2">
                            {VALUES.map((v, i) => (
                                <Reveal key={v.h} delay={(i % 2) * 0.08}>
                                    <div className="card-rl h-full">
                                        <h3 className="font-display text-lg font-bold text-brand-ink">{v.h}</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">{v.b}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="section">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <Reveal className="max-w-3xl">
                            <p className="eyebrow text-brand-blue">The team</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                People behind the framework
                            </h2>
                            <p className="prose-rl mt-5">
                                Placeholder: team bios, credentials, and photographs to be supplied.
                                The team spans relational-psychology research and clinical /
                                organisational practice.
                            </p>
                        </Reveal>
                        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {TEAM.map((member, i) => {
                                const CardInner = (
                                    <>
                                        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-brand-mist">
                                            {member.portrait ? (
                                                <img
                                                    src={member.portrait}
                                                    alt={member.portraitAlt}
                                                    className="h-full w-full object-cover object-[center_18%]"
                                                    width={480}
                                                    height={600}
                                                    loading="lazy"
                                                    decoding="async"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-sm text-brand-ash">
                                                    Portrait placeholder
                                                </div>
                                            )}
                                        </div>
                                        <h3 className="font-display mt-4 text-lg font-bold text-brand-ink">
                                            {member.name}
                                        </h3>
                                        <p className="text-sm text-brand-ash">{member.role}</p>
                                        <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">
                                            {member.bio}
                                        </p>
                                        {member.href ? (
                                            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-pink">
                                                View profile
                                                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                                            </span>
                                        ) : null}
                                    </>
                                );

                                return (
                                    <Reveal key={member.id} delay={i * 0.08}>
                                        {member.href ? (
                                            <Link
                                                to={member.href}
                                                className="card-rl block transition-shadow hover:shadow-[0_8px_24px_rgba(35,44,52,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink focus-visible:ring-offset-2"
                                            >
                                                {CardInner}
                                            </Link>
                                        ) : (
                                            <div className="card-rl">{CardInner}</div>
                                        )}
                                    </Reveal>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <Cta
                    title="Work with us"
                    body="Book a confidential consultation, or take the Assessment to find your starting point."
                    cta={{ label: 'Book a call', to: '/book' }}
                    variant="dark"
                />
            </main>
            <Footer />
        </div>
    );
}
