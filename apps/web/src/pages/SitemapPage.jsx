import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, FileText } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { SITE, organizationJsonLd, breadcrumbJsonLd } from '@/lib/site';
import { SITEMAP_SECTIONS, SITE_URL } from '@/lib/sitemapData';

export default function SitemapPage() {
    const trail = [
        { label: 'Home', to: '/' },
        { label: 'Sitemap', to: '/sitemap' },
    ];
    const title = `Sitemap | ${SITE.name}`;
    const description =
        'A complete index of every public page on The Relationship Lab — the R-Model, services, assessment, research, insights, accreditation, and how to get in touch.';

    const sitemapJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        name: 'Sitemap',
        url: `${SITE_URL}/sitemap`,
    };

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href={`${SITE_URL}/sitemap`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE_URL}/sitemap`} siteName={SITE.name} />
            <JsonLd data={[organizationJsonLd(), breadcrumbJsonLd(trail), sitemapJsonLd]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero
                    eyebrow="Sitemap"
                    title="Every page, in one place"
                    lede="A complete index of The Relationship Lab — the R-Model, our services, the assessment, research and insights, accreditation, and how to get in touch."
                />

                <section className="section">
                    <div className="mx-auto max-w-6xl px-5 md:px-8">
                        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
                            {SITEMAP_SECTIONS.map((section, si) => (
                                <Reveal key={section.title} delay={(si % 3) * 0.06}>
                                    <nav aria-label={section.title} className="card-rl h-full">
                                        <h2 className={`font-display text-lg font-bold uppercase tracking-widest ${section.color}`}>
                                            {section.title}
                                        </h2>
                                        <ul className="mt-5 space-y-4">
                                            {section.links.map((link) => (
                                                <li key={link.path}>
                                                    <Link
                                                        to={link.path}
                                                        className="group flex items-start gap-2 rounded-md -mx-2 px-2 py-1.5 transition-colors hover:bg-brand-mist/60"
                                                    >
                                                        <ArrowRight
                                                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-silver transition-colors group-hover:text-brand-pink"
                                                            strokeWidth={2.2}
                                                        />
                                                        <span>
                                                            <span className="block font-display text-base font-bold text-brand-ink transition-colors group-hover:text-brand-pink">
                                                                {link.label}
                                                            </span>
                                                            <span className="mt-0.5 block text-sm leading-relaxed text-brand-ink/65">
                                                                {link.description}
                                                            </span>
                                                            <span className="mt-1 block font-mono-rl text-xs text-brand-ash">
                                                                {link.path}
                                                            </span>
                                                        </span>
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </nav>
                                </Reveal>
                            ))}
                        </div>

                        <Reveal delay={0.1}>
                            <div className="mt-12 flex flex-col items-start gap-4 rounded-xl border border-brand-silver/40 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-start gap-3">
                                    <FileText className="mt-0.5 h-5 w-5 shrink-0 text-brand-pink" strokeWidth={2} />
                                    <div>
                                        <h2 className="font-display text-base font-bold text-brand-ink">
                                            Machine-readable sitemap
                                        </h2>
                                        <p className="mt-1 text-sm leading-relaxed text-brand-ink/70">
                                            For search engines and crawlers, an XML sitemap is available at{' '}
                                            <a
                                                href={`${SITE_URL}/sitemap.xml`}
                                                className="font-semibold text-brand-pink underline-offset-2 hover:underline"
                                            >
                                                /sitemap.xml
                                            </a>
                                            .
                                        </p>
                                    </div>
                                </div>
                                <a
                                    href={`${SITE_URL}/sitemap.xml`}
                                    className="btn-outline shrink-0"
                                >
                                    View sitemap.xml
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
