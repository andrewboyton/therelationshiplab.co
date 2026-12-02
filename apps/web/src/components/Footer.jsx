import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Linkedin, Twitter } from 'lucide-react';
import { Logo } from './Header';

const COLUMNS = [
    {
        title: 'The R-Model',
        color: 'text-brand-pink',
        links: [
            { label: 'Overview', to: '/r-model' },
            { label: 'Self', to: '/r-model/self' },
            { label: 'Other', to: '/r-model/other' },
            { label: 'Relationship', to: '/r-model/relationship' },
            { label: 'Reciprocal Elements', to: '/r-model/reciprocal-elements' },
        ],
    },
    {
        title: 'Services',
        color: 'text-brand-blue',
        links: [
            { label: 'Individuals', to: '/services/individuals' },
            { label: 'Couples', to: '/services/couples' },
            { label: 'Professionals', to: '/services/professionals' },
            { label: 'Organisations', to: '/services/organisations' },
            { label: 'Assessment', to: '/assessment' },
        ],
    },
    {
        title: 'The Lab',
        color: 'text-brand-teal',
        links: [
            { label: 'Research', to: '/research' },
            { label: 'Insights', to: '/insights' },
            { label: 'About', to: '/about' },
            { label: 'Accreditation', to: '/accreditation' },
            { label: 'Contact', to: '/contact' },
        ],
    },
];

const SOCIALS = [
    { icon: Instagram, label: 'Instagram' },
    { icon: Facebook, label: 'Facebook' },
    { icon: Youtube, label: 'YouTube' },
    { icon: Linkedin, label: 'LinkedIn' },
    { icon: Twitter, label: 'Twitter' },
];

export default function Footer() {
    return (
        <footer className="bg-brand-deep text-white">
            <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
                <div className="grid gap-12 md:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))]">
                    <div>
                        <div className="rounded-xl bg-white/5 p-6">
                            <Logo dark />
                            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
                                Where science meets art in building relationships. The R-Model —
                                a research-based blueprint for the most complex thing people build together.
                            </p>
                            <div className="mt-5 flex gap-3">
                                {SOCIALS.map(({ icon: Icon, label }) => (
                                    <a
                                        key={label}
                                        href="#top"
                                        aria-label={label}
                                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white/80 transition-colors hover:bg-brand-pink hover:text-white"
                                    >
                                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {COLUMNS.map((col) => (
                        <nav key={col.title} aria-label={col.title}>
                            <h3 className={`font-display text-sm font-bold uppercase tracking-widest ${col.color}`}>
                                {col.title}
                            </h3>
                            <ul className="mt-5 space-y-3">
                                {col.links.map((link) => (
                                    <li key={link.to}>
                                        <Link
                                            to={link.to}
                                            className="text-sm text-white/70 transition-colors hover:text-white"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-white/60 md:flex-row md:px-8">
                    <p>© {new Date().getFullYear()} The Relationship Lab. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link to="/contact" className="transition-colors hover:text-white">Contact</Link>
                        <a href="#top" className="transition-colors hover:text-white">Privacy &amp; GDPR</a>
                        <Link to="/sitemap" className="transition-colors hover:text-white">Sitemap</Link>
                        <a href="#top" className="transition-colors hover:text-white">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
