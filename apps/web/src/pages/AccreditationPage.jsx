import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, GraduationCap, Languages, Building2, ShieldCheck } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import Cta from '@/components/Cta';
import { SITE, organizationJsonLd, breadcrumbJsonLd } from '@/lib/site';

const WHY_IT_MATTERS = [
    {
        icon: ShieldCheck,
        h: 'It completes your existing training',
        b: 'CBT, TA, attachment theory, and coaching models all explain the individual. None of them define the relationship as its own object of study. The R-Model does, and integrates cleanly alongside whatever framework you already use.',
    },
    {
        icon: Languages,
        h: 'It gives you a shared, teachable language',
        b: 'Reciprocal elements such as Care, Communication, Confrontation, Contract, and Curiosity let you name what’s happening in a relationship precisely, and pass that language on to clients, teams, or trainees.',
    },
    {
        icon: Building2,
        h: 'It extends beyond couples work',
        b: 'The same mechanics that describe a marriage describe a leadership team, a family business, or a workplace culture. Certification positions you to work with organisations and leaders, not only individuals.',
    },
    {
        icon: GraduationCap,
        h: 'It signals rigour',
        b: 'A certified practitioner works from a defined structure, not instinct alone, which matters when credibility and diagnostic authority are what clients are paying for.',
    },
];

const LEVELS = [
    { level: 'Introduction', certified: false, focus: 'Familiarisation with core R-Model principles' },
    { level: 'Pioneer', certified: true, focus: 'Applying R-Model principles to self and others' },
    { level: 'Practitioner', certified: true, focus: 'Teaching and consulting; qualified to train at Introduction and Pioneer level' },
    { level: 'Supervisor', certified: true, focus: 'Supervising Practitioners' },
    { level: 'Trainer', certified: true, focus: 'Training and qualifying Supervisors and Practitioners' },
];

export default function AccreditationPage() {
    const trail = [
        { label: 'Home', to: '/' },
        { label: 'Accreditation', to: '/accreditation' },
    ];
    const title = `Accreditation & Certification | ${SITE.name}`;
    const description =
        'Get certified in the R-Model — the only framework that defines the relationship itself. Certification levels from Introduction to Trainer, with the standing to apply, teach, and consult professionally.';

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/accreditation`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE.url}/accreditation`} siteName={SITE.name} />
            <JsonLd data={[organizationJsonLd(), breadcrumbJsonLd(trail)]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero
                    eyebrow="Accreditation"
                    title="Why get certified in the R-Model"
                    lede="The R-Model is the only framework that defines and describes what a relationship actually is — not just what happens within the people inside it. Certification gives you a working command of that framework, and the standing to apply, teach, and consult on it professionally."
                />

                {/* Intro / definition */}
                <section className="section">
                    <div className="mx-auto max-w-3xl px-5 md:px-8">
                        <Reveal>
                            <p className="prose-rl">
                                Other models explain thoughts, emotions, or behaviour. The R-Model
                                explains the relationship itself: its structure, its mechanics, and the
                                reciprocal elements that determine whether it holds or breaks down.
                            </p>
                            <p className="prose-rl mt-4">
                                Certification gives you a working command of that framework, and the
                                standing to apply, teach, and consult on it professionally.
                            </p>
                        </Reveal>
                    </div>
                </section>

                {/* Why it matters */}
                <section className="section bg-white">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <Reveal className="max-w-3xl">
                            <p className="eyebrow text-brand-pink">Why it matters</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                What certification gives you
                            </h2>
                        </Reveal>
                        <div className="mt-10 grid gap-5 sm:grid-cols-2">
                            {WHY_IT_MATTERS.map((item, i) => (
                                <Reveal key={item.h} delay={(i % 2) * 0.08}>
                                    <div className="card-rl h-full">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-mist text-brand-pink">
                                            <item.icon className="h-5 w-5" strokeWidth={2} />
                                        </div>
                                        <h3 className="font-display mt-4 text-lg font-bold text-brand-ink">{item.h}</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">{item.b}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Certification levels table */}
                <section className="section">
                    <div className="mx-auto max-w-5xl px-5 md:px-8">
                        <Reveal className="max-w-3xl">
                            <p className="eyebrow text-brand-blue">Certification levels</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                A defined route into professional authority
                            </h2>
                            <p className="prose-rl mt-5">
                                Each level builds on the one before it, from personal application
                                through to teaching and supervising others, giving practitioners a
                                defined route into professional authority within the model.
                            </p>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <div className="mt-10 overflow-hidden rounded-xl border border-brand-silver/40 bg-white shadow-[0_1px_2px_rgba(35,44,52,0.04)]">
                                {/* Desktop table */}
                                <table className="hidden w-full text-left sm:table">
                                    <thead>
                                        <tr className="border-b border-brand-silver/40 bg-brand-mist/50">
                                            <th scope="col" className="px-6 py-4 font-display text-sm font-bold uppercase tracking-widest text-brand-ink">
                                                Level
                                            </th>
                                            <th scope="col" className="px-6 py-4 font-display text-sm font-bold uppercase tracking-widest text-brand-ink">
                                                Focus
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-brand-silver/30">
                                        {LEVELS.map((row) => (
                                            <tr key={row.level} className="transition-colors hover:bg-brand-mist/30">
                                                <th scope="row" className="whitespace-nowrap px-6 py-5 align-top">
                                                    <span className="font-display text-base font-bold text-brand-ink">{row.level}</span>
                                                    {!row.certified && (
                                                        <span className="ml-2 inline-block rounded-full bg-brand-mist px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-ash">
                                                            Non-certified
                                                        </span>
                                                    )}
                                                </th>
                                                <td className="px-6 py-5 text-sm leading-relaxed text-brand-ink/75">
                                                    {row.focus}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                {/* Mobile stacked layout */}
                                <ul className="sm:hidden">
                                    {LEVELS.map((row, i) => (
                                        <li
                                            key={row.level}
                                            className={i !== LEVELS.length - 1 ? 'border-b border-brand-silver/30 p-5' : 'p-5'}
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="font-display text-base font-bold text-brand-ink">{row.level}</span>
                                                {!row.certified && (
                                                    <span className="rounded-full bg-brand-mist px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-ash">
                                                        Non-certified
                                                    </span>
                                                )}
                                            </div>
                                            <p className="mt-2 text-sm leading-relaxed text-brand-ink/75">{row.focus}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    </div>
                </section>

                <Cta
                    title="Begin your certification"
                    body="Express your interest in R-Model certification and we’ll share the next available application route and dates with you."
                    cta={{ label: 'Book a call', to: '/book' }}
                    variant="dark"
                />
            </main>
            <Footer />
        </div>
    );
}
