import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import { SITE, organizationJsonLd, breadcrumbJsonLd } from '@/lib/site';

const inputClass =
    'w-full rounded-md border border-input bg-white px-4 py-3 text-sm text-brand-ink outline-none transition-shadow placeholder:text-brand-ash focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/30';

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);
    const [data, setData] = useState({ name: '', email: '', message: '' });

    const trail = [
        { label: 'Home', to: '/' },
        { label: 'Contact', to: '/contact' },
    ];
    const title = `Contact | ${SITE.name}`;
    const description = 'Get in touch with the Relationship Lab — for general enquiries, press, research collaboration, or organisational partnerships.';

    const submit = (e) => {
        e.preventDefault();
        // Placeholder: integrate with email capture (ConvertKit) + CRM (HubSpot).
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/contact`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE.url}/contact`} siteName={SITE.name} />
            <JsonLd data={[organizationJsonLd(), breadcrumbJsonLd(trail)]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />
                <PageHero
                    eyebrow="Contact"
                    title="Get in touch"
                    lede="General enquiries, press, research collaboration, or organisational partnerships — we’d like to hear from you."
                />

                <section className="section">
                    <div className="mx-auto grid max-w-5xl gap-10 px-5 md:px-8 lg:grid-cols-[1fr_320px]">
                        <Reveal>
                            <div className="card-rl">
                                {submitted ? (
                                    <div className="py-8 text-center">
                                        <p className="font-display text-2xl font-bold text-brand-ink">Message received.</p>
                                        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-ink/70">
                                            Thank you, {data.name.split(' ')[0] || 'there'}. We’ll reply to {data.email} shortly.
                                        </p>
                                        <button type="button" onClick={() => { setSubmitted(false); setData({ name: '', email: '', message: '' }); }} className="btn-outline mt-6">
                                            Send another message
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={submit} className="space-y-5">
                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <div className="flex flex-col gap-2">
                                                <label htmlFor="ct-name" className="text-sm font-semibold text-brand-ink">Name *</label>
                                                <input id="ct-name" required className={inputClass} value={data.name} onChange={(e) => setData((d) => ({ ...d, name: e.target.value }))} autoComplete="name" />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label htmlFor="ct-email" className="text-sm font-semibold text-brand-ink">Email *</label>
                                                <input id="ct-email" type="email" required className={inputClass} value={data.email} onChange={(e) => setData((d) => ({ ...d, email: e.target.value }))} autoComplete="email" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label htmlFor="ct-msg" className="text-sm font-semibold text-brand-ink">Message *</label>
                                            <textarea id="ct-msg" required rows={5} className={inputClass} value={data.message} onChange={(e) => setData((d) => ({ ...d, message: e.target.value }))} />
                                        </div>
                                        <button type="submit" className="btn-primary w-full">
                                            Send message
                                            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                                        </button>
                                        <p className="text-xs text-brand-ash">
                                            Placeholder: this form will integrate with ConvertKit (email
                                            capture) and HubSpot (CRM). GDPR-compliant, never sold.
                                        </p>
                                    </form>
                                )}
                            </div>
                        </Reveal>

                        <aside className="space-y-5">
                            <div className="card-rl">
                                <h2 className="font-display text-lg font-bold text-brand-ink">Direct</h2>
                                <ul className="mt-4 space-y-3 text-sm text-brand-ink/75">
                                    <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 text-brand-pink" /> {SITE.email}</li>
                                    <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 text-brand-pink" /> {SITE.phone}</li>
                                    <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 text-brand-pink" /> {SITE.address.addressLocality}, {SITE.address.addressCountry}</li>
                                </ul>
                                <p className="mt-4 text-xs text-brand-ash">Contact details are placeholders pending confirmation.</p>
                            </div>
                        </aside>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
