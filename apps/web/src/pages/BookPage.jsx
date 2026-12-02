import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, CheckCircle2, Calendar } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { SITE, organizationJsonLd, breadcrumbJsonLd } from '@/lib/site';

const TRACKS = [
    { value: 'individuals', label: 'Individuals' },
    { value: 'couples', label: 'Couples' },
    { value: 'professionals', label: 'Professionals' },
    { value: 'organisations', label: 'Organisations' },
    { value: 'unsure', label: 'Not sure yet' },
];

const inputClass =
    'w-full rounded-md border border-input bg-white px-4 py-3 text-sm text-brand-ink outline-none transition-shadow placeholder:text-brand-ash focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/30';

export default function BookPage() {
    const [submitted, setSubmitted] = useState(false);
    const [data, setData] = useState({ name: '', email: '', track: '', message: '' });

    const trail = [
        { label: 'Home', to: '/' },
        { label: 'Book', to: '/book' },
    ];
    const title = `Book a Consultation | ${SITE.name}`;
    const description = 'Book a confidential consultation with the Relationship Lab. Choose your track — individuals, couples, or organisations — and we’ll be in touch.';

    const submit = (e) => {
        e.preventDefault();
        // Placeholder: integrate with Calendly + HubSpot CRM on submission.
        // Until credentials are supplied, we record intent locally only.
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/book`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE.url}/book`} siteName={SITE.name} />
            <JsonLd data={[organizationJsonLd(), breadcrumbJsonLd(trail)]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero
                    eyebrow="Book"
                    title="Book a confidential consultation"
                    lede="Tell us a little about your situation and we’ll arrange a no-obligation conversation to see if the R-Model is right for you."
                />

                <section className="section">
                    <div className="mx-auto grid max-w-5xl gap-10 px-5 md:px-8 lg:grid-cols-[1fr_320px]">
                        <Reveal>
                            <div className="card-rl">
                                {submitted ? (
                                    <div className="py-8 text-center">
                                        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-green" strokeWidth={1.6} />
                                        <h2 className="font-display mt-4 text-2xl font-bold text-brand-ink">Thank you, {data.name.split(' ')[0] || 'there'}.</h2>
                                        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-ink/70">
                                            We’ve received your request and will be in touch at {data.email} to
                                            arrange your consultation. Your details stay private.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => { setSubmitted(false); setData({ name: '', email: '', track: '', message: '' }); }}
                                            className="btn-outline mt-6"
                                        >
                                            Submit another request
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={submit} className="space-y-5">
                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <div className="flex flex-col gap-2">
                                                <label htmlFor="bk-name" className="text-sm font-semibold text-brand-ink">Name *</label>
                                                <input id="bk-name" required className={inputClass} value={data.name} onChange={(e) => setData((d) => ({ ...d, name: e.target.value }))} autoComplete="name" />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label htmlFor="bk-email" className="text-sm font-semibold text-brand-ink">Email *</label>
                                                <input id="bk-email" type="email" required className={inputClass} value={data.email} onChange={(e) => setData((d) => ({ ...d, email: e.target.value }))} autoComplete="email" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label htmlFor="bk-track" className="text-sm font-semibold text-brand-ink">Which track?</label>
                                            <select id="bk-track" className={inputClass} value={data.track} onChange={(e) => setData((d) => ({ ...d, track: e.target.value }))}>
                                                <option value="">Select a track…</option>
                                                {TRACKS.map((t) => (
                                                    <option key={t.value} value={t.value}>{t.label}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label htmlFor="bk-msg" className="text-sm font-semibold text-brand-ink">A little about your situation</label>
                                            <textarea id="bk-msg" rows={4} className={inputClass} value={data.message} onChange={(e) => setData((d) => ({ ...d, message: e.target.value }))} placeholder="Optional — share as much or as little as you like." />
                                        </div>
                                        <button type="submit" className="btn-primary w-full">
                                            Request a consultation
                                            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                                        </button>
                                        <p className="text-xs text-brand-ash">
                                            Placeholder: this form will integrate with Calendly for
                                            scheduling and HubSpot for CRM. No third-party scripts load
                                            until you submit.
                                        </p>
                                    </form>
                                )}
                            </div>
                        </Reveal>

                        <aside className="space-y-5">
                            <div className="card-rl">
                                <h2 className="font-display text-lg font-bold text-brand-ink">Prefer to schedule directly?</h2>
                                <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">
                                    Placeholder: a live Calendly scheduler will appear here once the
                                    booking account is connected.
                                </p>
                                <a href="#top" className="btn-ghost mt-3 -ml-4">
                                    <Calendar className="h-4 w-4" strokeWidth={2.2} />
                                    Open scheduler (placeholder)
                                </a>
                            </div>
                            <div className="card-rl">
                                <h2 className="font-display text-lg font-bold text-brand-ink">Not sure where to start?</h2>
                                <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">
                                    The Assessment maps your situation to the right track in under three minutes.
                                </p>
                                <Link to="/assessment" className="btn-ghost mt-3 -ml-4">
                                    Take the Assessment
                                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                                </Link>
                            </div>
                        </aside>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
