import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, ArrowLeft, ExternalLink } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { SITE, organizationJsonLd, breadcrumbJsonLd } from '@/lib/site';
import { getTeamMember } from '@/lib/team';

const ANDREW_PHOTO =
    'https://andrewboyton.com/andrew-boyton-counsellor-psychotherapist-leamington-spa.webp';
const ANDREW_ALT =
    'Andrew Boyton, founder of The Relationship Lab and creator of the R-Model';
const ANDREW_SITE_URL = 'https://andrewboyton.com';

export default function AndrewBoytonPage() {
    const person = getTeamMember('andrew-boyton');
    const trail = [
        { label: 'Home', to: '/' },
        { label: 'About', to: '/about' },
        { label: person.name, to: person.href },
    ];
    const title = `Andrew Boyton, Founder | ${SITE.name}`;
    const description =
        'Andrew Boyton, founder of The Relationship Lab and creator of the R-Model. Counsellor and psychotherapist since 2005, Individual Member of BACP.';
    const pageUrl = `${SITE.url}${person.href}`;

    const personJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: person.name,
        jobTitle: person.role,
        image: ANDREW_PHOTO,
        url: pageUrl,
        worksFor: {
            '@type': 'Organization',
            name: SITE.name,
            url: SITE.url,
        },
        description: description,
    };

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={pageUrl} />
            </Helmet>
            <Seo
                title={title}
                description={description}
                url={pageUrl}
                siteName={SITE.name}
                image={ANDREW_PHOTO}
                type="profile"
            />
            <JsonLd data={[organizationJsonLd(), breadcrumbJsonLd(trail), personJsonLd]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />

                {/* Masthead — full-width lead portrait, then name / title / pull quote */}
                <section className="relative overflow-hidden border-b border-brand-silver/40 bg-brand-ink text-white">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_0%,rgba(217,30,99,0.2),transparent_52%)]" />
                    <Reveal>
                        <figure className="relative w-full">
                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-ink/5 md:aspect-[3/2] lg:aspect-[16/8]">
                                <img
                                    src={ANDREW_PHOTO}
                                    alt={ANDREW_ALT}
                                    className="h-full w-full object-cover object-[center_18%]"
                                    decoding="async"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/70 via-transparent to-transparent" />
                            </div>
                        </figure>
                    </Reveal>

                    <div className="relative mx-auto max-w-6xl px-5 md:px-8">
                        <div className="mx-auto max-w-4xl px-0 py-12 md:py-16 lg:py-20">
                            <Reveal>
                                <h1 className="font-display text-[2.65rem] font-bold leading-[1.02] tracking-tight md:text-5xl lg:text-[3.5rem]">
                                    {person.name}
                                </h1>
                                <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed tracking-wide text-white/72 md:text-base">
                                    {person.titleLine}
                                </p>
                                <blockquote className="mt-9 max-w-xl border-l-2 border-brand-pink pl-5 font-display text-xl font-bold leading-snug tracking-tight text-white md:text-2xl">
                                    “{person.pullQuote}”
                                </blockquote>
                                <div className="mt-10 flex flex-wrap gap-3">
                                    <Link to="/book" className="btn-primary">
                                        Book a call
                                        <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                                    </Link>
                                    <Link
                                        to="/about"
                                        className="btn min-h-[48px] border border-white/25 bg-transparent px-6 py-3 text-sm font-semibold text-white hover:border-white hover:bg-white/10"
                                    >
                                        <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
                                        Back to About
                                    </Link>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* About Andrew */}
                <section className="section">
                    <div className="mx-auto max-w-4xl px-5 md:px-8">
                        <Reveal>
                            <p className="eyebrow text-brand-teal">About</p>
                            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-brand-ink md:text-4xl">
                                About Andrew
                            </h2>
                            <p className="prose-rl mt-6">{person.aboutAndrew}</p>
                        </Reveal>
                    </div>
                </section>

                {/* Counselling and psychotherapy with Andrew */}
                <section className="section border-t border-brand-silver/40 bg-white">
                    <div className="mx-auto max-w-4xl px-5 md:px-8">
                        <Reveal>
                            <p className="eyebrow text-brand-blue">Practice</p>
                            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-brand-ink md:text-4xl">
                                Counselling and psychotherapy with Andrew
                            </h2>
                            <p className="prose-rl mt-6">
                                For personal counselling and psychotherapy for individuals, couples,
                                families and groups, in Leamington Spa or online, visit Andrew’s
                                practice website at{' '}
                                <a
                                    href={ANDREW_SITE_URL}
                                    className="font-semibold text-brand-pink underline decoration-brand-pink/40 underline-offset-2 hover:decoration-brand-pink"
                                >
                                    andrewboyton.com
                                </a>
                                .
                            </p>
                            <div className="mt-8">
                                <a
                                    href={ANDREW_SITE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary"
                                >
                                    Visit andrewboyton.com
                                    <ExternalLink className="h-4 w-4" strokeWidth={2.2} />
                                </a>
                            </div>
                        </Reveal>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
