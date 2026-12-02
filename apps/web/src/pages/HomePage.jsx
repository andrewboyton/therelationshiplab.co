import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, Play, ArrowUpRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import PillarMotif from '@/components/PillarMotif';
import PillarGrid from '@/components/PillarGrid';
import Cta from '@/components/Cta';
import { SITE, organizationJsonLd } from '@/lib/site';

const AUDIENCES = [
    {
        to: '/services/individuals',
        eyebrow: 'For individuals',
        title: 'Your relationship with yourself, and with others',
        body: 'One-to-one work on the Self system — awareness, regulation, and the narrative you bring into every connection.',
        color: 'text-brand-teal',
    },
    {
        to: '/services/couples',
        eyebrow: 'For couples',
        title: 'Two people, one system worth building deliberately',
        body: 'Strengthen attunement, communication, and repair — the interpersonal engine of every partnership.',
        color: 'text-brand-blue',
    },
    {
        to: '/services/organisations',
        eyebrow: 'For organisations',
        title: 'Relational leadership for teams and culture',
        body: 'The same blueprint, applied to teams: structure, rhythm, and shared meaning that hold a culture together under pressure.',
        color: 'text-brand-pink',
    },
];

const RESEARCH_STATS = [
    { value: '50+', label: 'Years of underlying couples research' },
    { value: '3', label: 'Interlocking systems in the R-Model' },
    { value: '1', label: 'Unified framework, three audiences' },
];

export default function HomePage() {
    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>The Relationship Lab — Where Science Meets Art in Building Relationships</title>
                <meta
                    name="description"
                    content="A relational-psychology consultancy built on the R-Model — a research-based blueprint for relationships. Work with individuals, couples, and organisations. Take the R-Model Assessment."
                />
                <link rel="canonical" href={SITE.url} />
            </Helmet>
            <Seo
                title="The Relationship Lab — Where Science Meets Art in Building Relationships"
                description="A relational-psychology consultancy built on the R-Model — a research-based blueprint for relationships. Individuals, couples, and organisations."
                url={SITE.url}
                siteName={SITE.name}
            />
            <JsonLd data={organizationJsonLd()} />
            <Header />
            <main>
                {/* Hero */}
                <section className="relative flex min-h-[88dvh] items-center overflow-hidden bg-brand-deep">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-deep via-brand-deep/95 to-brand-ink" />
                    <div
                        className="absolute inset-0 opacity-[0.06]"
                        style={{
                            backgroundImage:
                                'radial-gradient(circle at 20% 30%, #ed2a7b 0, transparent 40%), radial-gradient(circle at 80% 70%, #2f9e94 0, transparent 40%)',
                        }}
                        aria-hidden="true"
                    />
                    <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 py-24 md:px-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
                        <Reveal>
                            <p className="eyebrow text-brand-pink">The R-Model · Relational Psychology</p>
                            <h1 className="font-display mt-5 text-5xl font-bold leading-[1.02] tracking-tight text-white md:text-7xl">
                                Where Science Meets Art<br />in Building Relationships
                            </h1>
                            <p className="font-serif-accent mt-6 max-w-xl text-xl leading-relaxed text-white/80">
                                The relationship is potentially the most complex thing two or more
                                people build together — it functions as a life support system, not an
                                accessory. The R-Model is the blueprint for building it well.
                            </p>
                            <div className="mt-9 flex flex-wrap items-center gap-4">
                                <Link to="/assessment" className="btn-primary text-base">
                                    Take the Assessment
                                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                                </Link>
                                <Link
                                    to="/r-model"
                                    className="inline-flex min-h-[48px] items-center gap-2 px-2 py-3 text-base font-medium text-white underline decoration-brand-teal decoration-2 underline-offset-8 transition-colors hover:text-brand-teal"
                                >
                                    Understand the R-Model
                                </Link>
                            </div>
                        </Reveal>

                        <Reveal delay={0.15} className="hidden lg:block">
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                                <PillarMotif />
                                <p className="mt-4 text-center text-sm text-white/60">
                                    Three interlocking systems — one framework.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* Core premise */}
                <section className="section">
                    <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
                        <Reveal>
                            <p className="eyebrow text-brand-ash">The premise</p>
                            <p className="font-display mt-5 text-3xl font-bold leading-snug tracking-tight text-brand-ink md:text-4xl">
                                A relationship is not an accessory. It is a life support system —
                                <span className="text-brand-pink"> the most complex thing people build together.</span>
                            </p>
                            <p className="prose-rl mx-auto mt-6 text-left md:text-center">
                                The Relationship Lab treats relationships as systems that can be
                                understood, measured, and built deliberately. The R-Model gives that
                                work a single, research-based blueprint — the same one whether the
                                system is one person, two people, or a whole organisation.
                            </p>
                        </Reveal>
                    </div>
                </section>

                {/* The R-Model */}
                <section className="section bg-white">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <Reveal className="max-w-3xl">
                            <p className="eyebrow text-brand-pink">The framework</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                The R-Model
                            </h2>
                            <p className="font-serif-accent mt-4 text-xl leading-relaxed text-brand-ink/70">
                                Three interlocking systems — Self, Other, and Relationship — that
                                together describe how any relationship is built, and where it can be
                                strengthened.
                            </p>
                        </Reveal>
                        <div className="mt-12">
                            <PillarGrid />
                        </div>
                        <Reveal className="mt-10">
                            <Link to="/r-model" className="btn-outline">
                                See the full framework
                                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                            </Link>
                        </Reveal>
                    </div>
                </section>

                {/* Three audiences */}
                <section className="section">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <Reveal className="max-w-3xl">
                            <p className="eyebrow text-brand-blue">How we work</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                One framework, three audiences
                            </h2>
                        </Reveal>
                        <div className="mt-12 grid gap-5 md:grid-cols-3">
                            {AUDIENCES.map((a, i) => (
                                <Reveal key={a.to} delay={i * 0.08}>
                                    <Link to={a.to} className="card-rl group flex h-full flex-col transition-all hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(35,44,52,0.08)]">
                                        <p className={`eyebrow ${a.color}`}>{a.eyebrow}</p>
                                        <h3 className="font-display mt-3 text-xl font-bold leading-snug text-brand-ink">{a.title}</h3>
                                        <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-ink/70">{a.body}</p>
                                        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink transition-colors group-hover:text-brand-pink">
                                            Explore the track
                                            <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                                        </span>
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Assessment centrepiece */}
                <section className="section bg-brand-deep text-white">
                    <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
                        <Reveal>
                            <p className="eyebrow text-brand-pink">The centrepiece</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                                The R-Model Assessment
                            </h2>
                            <p className="font-serif-accent mt-4 text-xl leading-relaxed text-white/75">
                                A short, guided question flow that maps your relationship to the
                                three pillars — and points to the track where small changes make the
                                biggest difference.
                            </p>
                            <ul className="mt-6 space-y-3 text-sm text-white/70">
                                <li className="flex gap-3"><Play className="mt-0.5 h-4 w-4 text-brand-teal" /> Takes under three minutes.</li>
                                <li className="flex gap-3"><Play className="mt-0.5 h-4 w-4 text-brand-teal" /> Instant, scored result across Self / Other / Relationship.</li>
                                <li className="flex gap-3"><Play className="mt-0.5 h-4 w-4 text-brand-teal" /> A clear next step — no obligation.</li>
                            </ul>
                            <Link to="/assessment" className="btn-primary mt-8 text-base">
                                Start the Assessment
                                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                            </Link>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
                                <PillarMotif />
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* Research credibility */}
                <section className="section bg-white">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <Reveal className="max-w-3xl">
                            <p className="eyebrow text-brand-teal">Research &amp; evidence</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                Built on decades of relationship science
                            </h2>
                            <p className="prose-rl mt-5">
                                The R-Model synthesises decades of observational couples research
                                into a practical blueprint. Our research programme keeps the framework
                                honest — and keeps it improving.
                            </p>
                        </Reveal>
                        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-brand-silver/40 bg-brand-silver/40 sm:grid-cols-3">
                            {RESEARCH_STATS.map((s) => (
                                <div key={s.label} className="bg-white p-8 text-center">
                                    <p className="font-display text-4xl font-bold text-brand-pink md:text-5xl">{s.value}</p>
                                    <p className="mt-2 text-sm text-brand-ink/70">{s.label}</p>
                                </div>
                            ))}
                        </div>
                        <Reveal className="mt-10">
                            <Link to="/research" className="btn-outline">
                                Read the research
                                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                            </Link>
                        </Reveal>
                    </div>
                </section>

                {/* Insights teaser */}
                <section className="section">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <Reveal className="flex flex-wrap items-end justify-between gap-4">
                            <div className="max-w-2xl">
                                <p className="eyebrow text-brand-blue">Insights</p>
                                <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                    Thinking on the science of connection
                                </h2>
                            </div>
                            <Link to="/insights" className="btn-ghost">
                                All insights
                                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                            </Link>
                        </Reveal>
                        <div className="mt-10 grid gap-5 md:grid-cols-3">
                            {[0, 1, 2].map((i) => (
                                <Reveal key={i} delay={i * 0.08}>
                                    <Link to="/insights" className="card-rl group flex h-full flex-col">
                                        <span className="eyebrow text-brand-ash">Article placeholder</span>
                                        <h3 className="font-display mt-3 text-lg font-bold leading-snug text-brand-ink">
                                            Insight title {i + 1} — placeholder
                                        </h3>
                                        <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-ink/70">
                                            A short placeholder for an insights article. Final copy to be
                                            supplied by the editorial team.
                                        </p>
                                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink group-hover:text-brand-pink">
                                            Read <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                                        </span>
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                <Cta
                    title="Find out where your relationship is strongest — and where to begin"
                    body="Take the R-Model Assessment, or book a confidential consultation to talk through your situation."
                    cta={{ label: 'Take the Assessment', to: '/assessment' }}
                    variant="accent"
                />
            </main>
            <Footer />
        </div>
    );
}
