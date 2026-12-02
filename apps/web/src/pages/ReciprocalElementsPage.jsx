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
import Cta from '@/components/Cta';
import { SITE, organizationJsonLd, breadcrumbJsonLd, serviceJsonLd } from '@/lib/site';

export default function ReciprocalElementsPage() {
    const trail = [
        { label: 'Home', to: '/' },
        { label: 'The R-Model', to: '/r-model' },
        { label: 'Reciprocal Relational Elements', to: '/r-model/reciprocal-elements' },
    ];

    const title = `Reciprocal Relational Elements — The R-Model | ${SITE.name}`;
    const description =
        'The R-Model breaks reciprocity down into named, nameable parts — the C-elements that every relationship runs on. Care, Candour, Commitment, Contempt and more: a vocabulary for the fog of a struggling relationship.';

    const positive = [
        'Care',
        'Communication',
        'Consideration',
        'Commitment',
        'Confidence',
        'Courage',
        'Curiosity',
        'Compassion',
        'Contract',
        'Contentment',
    ];

    const negative = [
        'Comparison',
        'Criticism',
        'Contempt',
        'Countering',
        'Closedown',
        'Collusion',
        'Complacency',
        'Condescension',
    ];

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/r-model/reciprocal-elements`} />
            </Helmet>
            <Seo
                title={title}
                description={description}
                url={`${SITE.url}/r-model/reciprocal-elements`}
                siteName={SITE.name}
            />
            <JsonLd
                data={[
                    organizationJsonLd(),
                    serviceJsonLd({
                        name: 'Reciprocal Relational Elements — R-Model',
                        description,
                        path: '/r-model/reciprocal-elements',
                        serviceType: 'Relational psychology framework',
                    }),
                    breadcrumbJsonLd(trail),
                ]}
            />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero
                    eyebrow="The R-Model · Reciprocal Relational Elements"
                    title="Reciprocal Relational Elements"
                    lede="Every relationship runs on something. The R-Model calls it reciprocity, and breaks it down into named, nameable parts."
                >
                    <Link to="/assessment" className="btn-primary">
                        Take the Assessment
                        <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                    </Link>
                </PageHero>

                {/* Opening essay */}
                <section className="section">
                    <div className="mx-auto max-w-3xl px-5 md:px-8">
                        <Reveal>
                            <p className="prose-rl">
                                Every relationship runs on something. Call it goodwill, call it
                                chemistry, call it whatever your nan called it. The R-Model calls it
                                reciprocity, and it breaks that reciprocity down into named, nameable
                                parts. We think this matters more than it sounds like it should.
                            </p>
                            <p className="prose-rl mt-4">
                                Here&apos;s the trick the model plays, gently. Every one of these
                                elements starts with the letter C. Not for branding. Because once you
                                notice the pattern, you start noticing the elements themselves, in the
                                wild, mid-argument, mid-dinner, mid-silence in the car.{' '}
                                <strong className="text-brand-teal">Care</strong>.{' '}
                                <strong className="text-brand-blue">Candour</strong>.{' '}
                                <strong className="text-brand-pink">Commitment</strong>.{' '}
                                <strong className="text-brand-ink">Contempt</strong>. You&apos;ll find
                                you already knew these words. You just hadn&apos;t clocked that they
                                were load bearing.
                            </p>
                            <p className="prose-rl mt-4">
                                An element is reciprocal because it only means something when it moves
                                both ways. One person offering Care into a relationship where none comes
                                back isn&apos;t kindness sustained, it&apos;s kindness spent. Eventually
                                the account runs dry, however good the intentions were on the way in.
                                This is why couples, teams, and families rarely fall apart over one big
                                betrayal. They fall apart over a hundred small, one directional
                                exchanges that nobody was counting.
                            </p>
                        </Reveal>
                    </div>
                </section>

                {/* The positive elements */}
                <section className="section bg-white">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <Reveal className="max-w-3xl">
                            <p className="eyebrow text-brand-teal">The positive elements</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                The ones that build something
                            </h2>
                        </Reveal>

                        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_360px] lg:items-start">
                            <Reveal>
                                <p className="prose-rl">
                                    These are the ones that build something. Care, Communication,
                                    Consideration, Commitment, Confidence, Courage, Curiosity,
                                    Compassion, Contract, Contentment, and more besides, the list keeps
                                    earning new entries as we watch relationships closely enough. What
                                    they share is a kind of unglamorous reliability. Nobody writes love
                                    songs about Consistency, but ask anyone who&apos;s lived without it.
                                </p>
                                <p className="prose-rl mt-4">
                                    Some of these pair up in ways worth noticing. Curiosity without
                                    Contract turns into nosiness. Care without Congruence turns into
                                    performance. The elements aren&apos;t a checklist you tick off alone,
                                    they&apos;re a chemistry set, and the combinations matter as much as
                                    the ingredients.
                                </p>
                            </Reveal>

                            <Reveal delay={0.12}>
                                <div className="rounded-xl border border-brand-silver/40 bg-brand-paper p-6">
                                    <p className="eyebrow text-brand-teal">Positive C-elements</p>
                                    <ul className="mt-4 flex flex-wrap gap-2">
                                        {positive.map((el) => (
                                            <li
                                                key={el}
                                                className="rounded-full border border-brand-teal/30 bg-brand-teal/10 px-3 py-1.5 text-sm font-semibold text-brand-teal"
                                            >
                                                {el}
                                            </li>
                                        ))}
                                        <li className="rounded-full border border-brand-silver/50 bg-white px-3 py-1.5 text-sm font-medium text-brand-ash">
                                            + more
                                        </li>
                                    </ul>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* The negative elements */}
                <section className="section">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <Reveal className="max-w-3xl">
                            <p className="eyebrow text-brand-pink">The negative elements</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                The ones that erode
                            </h2>
                        </Reveal>

                        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_360px] lg:items-start">
                            <Reveal>
                                <p className="prose-rl">
                                    The model doesn&apos;t pretend relationships are only built from nice
                                    words. There are elements that erode, quietly and specifically:
                                    Comparison, Criticism, Contempt, Countering, Closedown, Collusion,
                                    Complacency, Condescension. Notice that these aren&apos;t the opposite
                                    of the positive elements. Contempt isn&apos;t the absence of Care,
                                    it&apos;s its own active force, doing its own damage.
                                </p>
                                <p className="prose-rl mt-4">
                                    We find this useful precisely because it isn&apos;t moralistic. Nobody
                                    needs telling that contempt is bad. What&apos;s more useful is being
                                    able to say &ldquo;that was Countering, not Confrontation&rdquo; and
                                    suddenly the argument has a name, and a name you can work with.
                                </p>
                            </Reveal>

                            <Reveal delay={0.12}>
                                <div className="rounded-xl border border-brand-silver/40 bg-white p-6">
                                    <p className="eyebrow text-brand-pink">Negative C-elements</p>
                                    <ul className="mt-4 flex flex-wrap gap-2">
                                        {negative.map((el) => (
                                            <li
                                                key={el}
                                                className="rounded-full border border-brand-pink/30 bg-brand-pink/10 px-3 py-1.5 text-sm font-semibold text-brand-pink"
                                            >
                                                {el}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* Why bother naming any of it */}
                <section className="section bg-brand-deep text-white">
                    <div className="mx-auto max-w-3xl px-5 md:px-8">
                        <Reveal>
                            <p className="eyebrow text-brand-pink">Why bother naming any of it</p>
                            <h2 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                                From fog to something you can look at together
                            </h2>
                            <p className="mt-6 text-lg leading-relaxed text-white/80">
                                Because &ldquo;something&apos;s wrong between us&rdquo; is a feeling nobody
                                can act on. &ldquo;We&apos;ve lost Contentment&rdquo; is a diagnosis. The
                                Reciprocal Elements exist to turn the fog of a struggling relationship
                                into something you can actually look at together, without anyone needing
                                to be the villain of the story.
                            </p>
                            <p className="mt-5 font-serif-accent text-xl leading-relaxed text-white/90 md:text-2xl">
                                Worth asking yourself, before you close this page: which of these have
                                you been giving lately, and which have you been quietly waiting to
                                receive?
                            </p>
                        </Reveal>
                    </div>
                </section>

                <Cta
                    title="See which elements your relationship is running on"
                    body="The Assessment maps your relationship to the R-Model and surfaces the elements that need attention."
                    cta={{ label: 'Take the Assessment', to: '/assessment' }}
                    variant="light"
                />
            </main>
            <Footer />
        </div>
    );
}
