import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import Cta from '@/components/Cta';
import { SITE, organizationJsonLd, breadcrumbJsonLd } from '@/lib/site';
import { getTeamMember } from '@/lib/team';

function EditorialFigure({ image, className = '', frameClassName = '', imgClassName = '' }) {
    return (
        <figure className={className}>
            <div className={`overflow-hidden rounded-lg bg-brand-ink/5 ${frameClassName}`}>
                <img
                    src={image.src}
                    alt={image.alt}
                    className={`h-full w-full object-cover ${imgClassName}`}
                    loading="lazy"
                    decoding="async"
                />
            </div>
            {image.caption ? (
                <figcaption className="mt-3 max-w-sm text-xs font-medium leading-relaxed tracking-wide text-brand-ash">
                    {image.caption}
                </figcaption>
            ) : null}
        </figure>
    );
}

export default function GemmaNicePage() {
    const person = getTeamMember('gemma-nice');
    const imgs = person.images;
    const trail = [
        { label: 'Home', to: '/' },
        { label: 'About', to: '/about' },
        { label: person.name, to: person.href },
    ];
    const title = `${person.name} — ${person.role} | ${SITE.name}`;
    const description = `${person.name}, ${person.titleLine}. ${person.bio}`;
    const pageUrl = `${SITE.url}${person.href}`;

    const personJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: person.name,
        jobTitle: person.role,
        image: [imgs.lead.src, imgs.context.src, imgs.secondary.src, imgs.intimate.src],
        url: pageUrl,
        worksFor: {
            '@type': 'Organization',
            name: SITE.name,
            url: SITE.url,
        },
        description: person.bio,
        knowsAbout: person.expertise,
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
                image={person.portrait}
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
                                    src={imgs.lead.src}
                                    alt={imgs.lead.alt}
                                    className="h-full w-full object-cover object-[center_18%]"
                                    width={720}
                                    height={960}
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

                {/* Who she works with + Her approach — gallery candid */}
                <section className="section">
                    <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16 xl:gap-20">
                        <Reveal className="lg:sticky lg:top-28">
                            <EditorialFigure
                                image={imgs.context}
                                frameClassName="max-h-[520px]"
                                imgClassName="aspect-[3/4] max-h-[520px] object-[center_16%]"
                            />
                        </Reveal>

                        <div className="space-y-14">
                            <Reveal delay={0.05}>
                                <p className="eyebrow text-brand-teal">Audience</p>
                                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-brand-ink md:text-4xl">
                                    Who She Works With
                                </h2>
                                <p className="prose-rl mt-5">{person.whoTheyWorkWithIntro}</p>
                                <p className="mt-6 text-sm font-semibold text-brand-ink">
                                    Her practice extends to:
                                </p>
                                <ul className="mt-3 space-y-0 divide-y divide-brand-silver/50 border-y border-brand-silver/50">
                                    {person.whoTheyWorkWith.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-4 py-3.5 text-sm leading-relaxed text-brand-ink/80"
                                        >
                                            <span
                                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal"
                                                aria-hidden
                                            />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>

                            <Reveal delay={0.08}>
                                <p className="eyebrow text-brand-pink">Method</p>
                                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-brand-ink md:text-4xl">
                                    Her Approach
                                </h2>
                                <p className="prose-rl mt-5">{person.approachIntro}</p>
                                <ul className="mt-6 space-y-4">
                                    {person.approachStrands.map((strand) => (
                                        <li
                                            key={strand.title}
                                            className="rounded-lg border border-brand-silver/40 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(35,44,52,0.04)]"
                                        >
                                            <p className="text-sm font-bold text-brand-ink">
                                                {strand.title}
                                            </p>
                                            <p className="mt-1 text-sm leading-relaxed text-brand-ink/70">
                                                {strand.detail}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                                <p className="prose-rl mt-6">{person.approachClosing}</p>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* Specialist focus + Lab role — secondary portrait band */}
                <section className="section border-y border-brand-silver/40 bg-white">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <Reveal>
                            <EditorialFigure
                                image={imgs.secondary}
                                frameClassName=""
                                imgClassName="aspect-[16/9] w-full object-[center_14%]"
                            />
                        </Reveal>

                        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-16">
                            <Reveal>
                                <p className="eyebrow text-brand-blue">Specialisms</p>
                                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-brand-ink md:text-4xl">
                                    Specialist Focus
                                </h2>
                                <ul className="mt-8 space-y-0 divide-y divide-brand-silver/50 border-y border-brand-silver/50">
                                    {person.expertise.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-4 py-3.5 text-sm leading-relaxed text-brand-ink/80"
                                        >
                                            <span
                                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-pink"
                                                aria-hidden
                                            />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <p className="prose-rl mt-6">{person.expertiseNote}</p>
                            </Reveal>

                            <Reveal delay={0.08}>
                                <p className="eyebrow text-brand-pink">The Lab</p>
                                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-brand-ink md:text-4xl">
                                    Role at The Relationship Lab
                                </h2>
                                <div className="prose-rl mt-6 space-y-4">
                                    {person.labRole.map((para) => (
                                        <p key={para.slice(0, 40)}>{para}</p>
                                    ))}
                                </div>
                                <p className="mt-8 text-sm font-semibold text-brand-ink">
                                    Her contribution reflects a core principle of The Relationship Lab:
                                </p>
                                <blockquote className="mt-4 border-l-2 border-brand-pink/70 bg-brand-paper px-5 py-4 font-display text-lg font-bold leading-snug text-brand-ink md:text-xl">
                                    “{person.approachPrinciple}”
                                </blockquote>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* In Her Own Words */}
                <section className="section">
                    <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1.32fr)] lg:gap-16">
                        <Reveal className="lg:sticky lg:top-28">
                            <EditorialFigure
                                image={imgs.intimate}
                                frameClassName="max-h-[440px]"
                                imgClassName="aspect-[3/4] max-h-[440px] object-[center_14%]"
                            />
                        </Reveal>
                        <Reveal delay={0.06}>
                            <p className="eyebrow text-brand-pink">Voice</p>
                            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-brand-ink md:text-4xl">
                                In Her Own Words
                            </h2>
                            <blockquote className="mt-8 space-y-5 border-l-2 border-brand-pink pl-5 md:pl-6">
                                {person.ownWords.map((para) => (
                                    <p
                                        key={para.slice(0, 48)}
                                        className="font-display text-lg font-semibold leading-relaxed tracking-tight text-brand-ink md:text-xl"
                                    >
                                        “{para}”
                                    </p>
                                ))}
                            </blockquote>
                            <footer className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-brand-ash">
                                — {person.name}
                            </footer>
                        </Reveal>
                    </div>
                </section>

                <Cta
                    title={`Work with ${person.name.split(' ')[0]}`}
                    body="Book a confidential consultation to explore how collaboration with The Relationship Lab can support your relationships and practice."
                    cta={{ label: 'Book a call', to: '/book' }}
                    variant="dark"
                />
            </main>
            <Footer />
        </div>
    );
}
