import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowUpRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import Cta from '@/components/Cta';
import { SITE, organizationJsonLd, breadcrumbJsonLd, articleJsonLd } from '@/lib/site';

const POSTS = [
    { slug: 'placeholder-1', title: 'Placeholder: Why repair matters more than conflict', date: '2026-01-15', excerpt: 'A placeholder excerpt for an insights article on the Other system and the research on repair.' },
    { slug: 'placeholder-2', title: 'Placeholder: The architecture of a sturdy relationship', date: '2025-12-02', excerpt: 'A placeholder excerpt on the Relationship system — structure, rhythm, and shared meaning.' },
    { slug: 'placeholder-3', title: 'Placeholder: Self-regulation as a relational act', date: '2025-10-20', excerpt: 'A placeholder excerpt on the Self system and why internal work is relational work.' },
    { slug: 'placeholder-4', title: 'Placeholder: Relational leadership under pressure', date: '2025-09-05', excerpt: 'A placeholder excerpt on applying the R-Model to teams and organisations.' },
];

export default function InsightsPage() {
    const trail = [
        { label: 'Home', to: '/' },
        { label: 'Insights', to: '/insights' },
    ];
    const title = `Insights | ${SITE.name}`;
    const description = 'Thinking on the science of connection — articles on the R-Model, relationship research, and relational practice for individuals, couples, and organisations.';

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/insights`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE.url}/insights`} siteName={SITE.name} />
            <JsonLd data={[organizationJsonLd(), breadcrumbJsonLd(trail), articleJsonLd({ title: POSTS[0].title, description: POSTS[0].excerpt, path: '/insights', datePublished: POSTS[0].date })]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero
                    eyebrow="Insights"
                    title="Thinking on the science of connection"
                    lede="Articles and notes on the R-Model, relationship research, and relational practice."
                />

                <section className="section">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <div className="grid gap-5 md:grid-cols-2">
                            {POSTS.map((post, i) => (
                                <Reveal key={post.slug} delay={(i % 2) * 0.08}>
                                    <Link to="/insights" className="card-rl group flex h-full flex-col transition-all hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(35,44,52,0.08)]">
                                        <p className="eyebrow text-brand-ash">{new Date(post.date).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                        <h2 className="font-display mt-3 text-xl font-bold leading-snug text-brand-ink">{post.title}</h2>
                                        <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-ink/70">{post.excerpt}</p>
                                        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink group-hover:text-brand-pink">
                                            Read article
                                            <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                                        </span>
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                        <p className="mt-8 text-center text-xs text-brand-ash">
                            Placeholder articles — final copy and individual article pages to be supplied.
                        </p>
                    </div>
                </section>

                <Cta
                    title="Put the thinking into practice"
                    body="Take the R-Model Assessment or book a consultation."
                    cta={{ label: 'Take the Assessment', to: '/assessment' }}
                    variant="dark"
                />
            </main>
            <Footer />
        </div>
    );
}
