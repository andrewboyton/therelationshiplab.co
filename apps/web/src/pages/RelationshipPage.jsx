import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, ArrowLeft, Eye, Ear, Heart } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import PillarMotif from '@/components/PillarMotif';
import Cta from '@/components/Cta';
import { PILLAR_ORDER, PILLAR_CONTENT } from '@/lib/pillars';
import { SITE, serviceJsonLd, breadcrumbJsonLd } from '@/lib/site';

// The Relationship pillar is rendered as a bespoke editorial page so the
// artifact's richer structure (the First Law, the three modes of being
// experienced, and the settings where a relationship lives) is honoured
// faithfully. The shared design system — PageHero, Reveal, PillarMotif,
// Cta, breadcrumbs, metadata — is preserved exactly as on the other pillars.

const SETTINGS = ['Family', 'Home', 'Work', 'Friendship', 'Online', 'Offline', 'Chance encounters'];

const MODES = [
    {
        icon: Eye,
        label: 'Seen',
        body: 'In a look that actually lands, rather than passes over us.',
    },
    {
        icon: Ear,
        label: 'Heard',
        body: 'In a tone, a silence, a voice that means something.',
    },
    {
        icon: Heart,
        label: 'Experienced',
        body: 'Felt in the body, felt in the room, long after the words are gone.',
    },
];

export default function RelationshipPage() {
    const pillarKey = 'relationship';
    const p = PILLAR_CONTENT[pillarKey];
    const idx = PILLAR_ORDER.indexOf(pillarKey);
    const next = PILLAR_ORDER[(idx + 1) % PILLAR_ORDER.length];
    const nextP = PILLAR_CONTENT[next];
    const nextC = nextP.color === 'brand-teal' ? 'text-brand-teal' : nextP.color === 'brand-blue' ? 'text-brand-blue' : 'text-brand-pink';
    const nextSoft = nextP.color === 'brand-teal' ? 'bg-brand-teal/10' : nextP.color === 'brand-blue' ? 'bg-brand-blue/10' : 'bg-brand-pink/10';

    const trail = [
        { label: 'Home', to: '/' },
        { label: 'The R-Model', to: '/r-model' },
        { label: 'Relationship', to: '/r-model/relationship' },
    ];

    const title = `Relationship — The R-Model | ${SITE.name}`;
    const description =
        'A relationship exists only when Self is aware of Other, and Other is aware of Self, both at once. The R-Model treats relationship as a phenomenological construct — a real thing, known through experience.';

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/r-model/relationship`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE.url}/r-model/relationship`} siteName={SITE.name} />
            <JsonLd
                data={[
                    serviceJsonLd({
                        name: 'Relationship — R-Model pillar',
                        description,
                        path: '/r-model/relationship',
                        serviceType: 'Relational psychology framework',
                    }),
                    breadcrumbJsonLd(trail),
                ]}
            />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero
                    title="Relationship"
                    lede="A relationship is not a thing we own. It is a thing we experience — and keep making, together, every time we actually see each other."
                />

                <section className="section">
                    <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_360px]">
                        <div className="space-y-16">
                            {/* How it begins */}
                            <Reveal>
                                <p className="font-display text-2xl font-bold text-brand-pink">The shared system</p>
                                <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-brand-ink md:text-4xl">
                                    How it begins
                                </h2>
                                <p className="mt-5 leading-relaxed text-brand-ink/75">
                                    The R-Model calls this the First Law, and it’s really the simplest idea the whole
                                    framework rests on. A relationship exists only when Self is aware of Other, and Other
                                    is aware of Self, both at once, each knowing the other is there.
                                </p>
                                <blockquote className="font-serif-accent mt-6 border-l-2 border-brand-pink/60 pl-6 text-xl italic leading-relaxed text-brand-ink/85 md:text-2xl">
                                    “A relationship can only begin and exist when Self is aware of Other, and Other is
                                    aware of Self.”
                                </blockquote>
                                <p className="mt-6 leading-relaxed text-brand-ink/75">
                                    Not one person noticing while the other looks away. Not history, or paperwork, or a
                                    shared surname. Just two people, seeing and being seen, at the same time. That’s the
                                    whole beginning of it.
                                </p>
                            </Reveal>

                            {/* A thing we experience, not a thing we own */}
                            <Reveal>
                                <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-brand-ink md:text-4xl">
                                    A thing we experience, not a thing we own
                                </h2>
                                <p className="mt-5 leading-relaxed text-brand-ink/75">
                                    This is why the R-Model treats a relationship as what philosophers call a
                                    phenomenological construct. Not a metaphor for something else, and not empty space
                                    between two people. A real thing, known only through experience, and entirely real
                                    because of what that experience does to us.
                                </p>

                                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                                    {MODES.map((m) => (
                                        <div
                                            key={m.label}
                                            className="rounded-xl border border-brand-silver/40 bg-white p-6"
                                        >
                                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-pink/10 text-brand-pink">
                                                <m.icon className="h-5 w-5" strokeWidth={2.2} />
                                            </span>
                                            <h3 className="font-display mt-4 text-lg font-bold text-brand-ink">
                                                {m.label}
                                            </h3>
                                            <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">{m.body}</p>
                                        </div>
                                    ))}
                                </div>
                            </Reveal>

                            {/* Wherever two people meet */}
                            <Reveal>
                                <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-brand-ink md:text-4xl">
                                    Wherever two people meet
                                </h2>
                                <p className="mt-5 leading-relaxed text-brand-ink/75">
                                    Because it lives in the meeting itself, a relationship doesn’t belong to any one
                                    setting. It belongs wherever Self finds Other, and stays open to being found back.
                                </p>

                                <ul className="mt-6 flex flex-wrap gap-2.5">
                                    {SETTINGS.map((s) => (
                                        <li
                                            key={s}
                                            className="rounded-full border border-brand-pink/30 bg-brand-pink/5 px-4 py-1.5 text-sm font-semibold text-brand-pink"
                                        >
                                            {s}
                                        </li>
                                    ))}
                                </ul>

                                <p className="mt-6 leading-relaxed text-brand-ink/75">
                                    Different rooms, different rules, same beginning. And because it only ever exists in
                                    the moment of mutual awareness, it has to keep happening to keep existing. A
                                    relationship isn’t something we have once and keep forever. It’s something we keep
                                    making, together, every time we actually see each other.
                                </p>
                            </Reveal>
                        </div>

                        {/* Sidebar — matches the other pillar pages */}
                        <aside className="lg:sticky lg:top-24 lg:self-start">
                            <div className="rounded-xl border border-brand-silver/40 bg-white p-6">
                                <PillarMotif active={pillarKey} />
                                <p className="mt-4 text-center text-xs text-brand-ash">
                                    The Relationship pillar within the R-Model.
                                </p>
                            </div>
                            <div className="mt-5 rounded-xl bg-brand-ink p-6 text-white">
                                <p className="text-sm text-white/75">
                                    Where does the Relationship pillar sit for you?
                                </p>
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
                                <p className={`font-display text-xl font-bold ${nextC}`}>{nextP.name}</p>
                            </div>
                            <span
                                className={`flex h-11 w-11 items-center justify-center rounded-full ${nextSoft} ${nextC} transition-transform group-hover:translate-x-1`}
                            >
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
