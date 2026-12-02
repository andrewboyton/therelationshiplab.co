import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';

const NAV = [
    { label: 'The R-Model', to: '/r-model', children: [
        { label: 'Overview', to: '/r-model' },
        { label: 'Self', to: '/r-model/self', desc: 'The internal system' },
        { label: 'Other', to: '/r-model/other', desc: 'The interpersonal system' },
        { label: 'Relationship', to: '/r-model/relationship', desc: 'The shared system' },
        { label: 'Reciprocal Elements', to: '/r-model/reciprocal-elements', desc: 'The C-elements reciprocity runs on' },
    ]},
    { label: 'Services', to: '/services', children: [
        { label: 'All services', to: '/services' },
        { label: 'Individuals', to: '/services/individuals', desc: 'Personal relational work' },
        { label: 'Couples', to: '/services/couples', desc: 'Two-person systems' },
        { label: 'Professionals', to: '/services/professionals', desc: 'Practitioners & clinicians' },
        { label: 'Organisations', to: '/services/organisations', desc: 'Teams & leadership' },
    ]},
    { label: 'Assessment', to: '/assessment' },
    { label: 'Insights', to: '/insights' },
    { label: 'About', to: '/about', children: [
        { label: 'Overview', to: '/about' },
        { label: 'Research', to: '/research' },
        { label: 'Accreditation', to: '/accreditation' },
    ]},
];

export function Logo({ dark = false }) {
    return (
        <Link to="/" className="flex items-center gap-2.5 select-none" aria-label="The Relationship Lab — home">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-pink font-display text-sm font-bold text-white">
                RL
            </span>
            <span className={`font-display text-lg font-bold leading-none tracking-tight ${dark ? 'text-white' : 'text-brand-ink'}`}>
                The Relationship Lab
            </span>
        </Link>
    );
}

function NavItem({ item, onNavigate }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const timer = useRef(null);

    const enter = () => { clearTimeout(timer.current); setOpen(true); };
    const leave = () => { timer.current = setTimeout(() => setOpen(false), 120); };

    if (!item.children) {
        return (
            <Link
                to={item.to}
                onClick={onNavigate}
                className="text-sm font-medium text-brand-ink/80 transition-colors hover:text-brand-pink"
            >
                {item.label}
            </Link>
        );
    }

    return (
        <div ref={ref} className="relative" onMouseEnter={enter} onMouseLeave={leave}>
            <Link
                to={item.to}
                onClick={onNavigate}
                className="inline-flex items-center gap-1 text-sm font-medium text-brand-ink/80 transition-colors hover:text-brand-pink"
            >
                {item.label}
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} strokeWidth={2.4} />
            </Link>
            {open && (
                <div className="absolute left-0 top-full z-50 w-72 pt-3">
                    <div className="overflow-hidden rounded-lg border border-brand-silver/40 bg-white p-2 shadow-xl">
                        {item.children.map((c) => (
                            <Link
                                key={c.to}
                                to={c.to}
                                onClick={() => { setOpen(false); onNavigate?.(); }}
                                className="block rounded-md px-3 py-2.5 transition-colors hover:bg-brand-mist"
                            >
                                <span className="block text-sm font-semibold text-brand-ink">{c.label}</span>
                                {c.desc && <span className="block text-xs text-brand-ash">{c.desc}</span>}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default function Header() {
    const [open, setOpen] = useState(false);
    const location = useLocation();

    useEffect(() => { setOpen(false); }, [location.pathname]);

    return (
        <header className="sticky top-0 z-50 border-b border-brand-silver/30 bg-brand-paper/95 backdrop-blur supports-[backdrop-filter]:bg-brand-paper/85">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
                <Logo />

                <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
                    {NAV.map((item) => (
                        <NavItem key={item.to} item={item} />
                    ))}
                </nav>

                <div className="hidden xl:block">
                    <Link to="/book" className="btn-primary">
                        Book a call
                        <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                    </Link>
                </div>

                <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-brand-ink xl:hidden"
                    onClick={() => setOpen((v) => !v)}
                    aria-expanded={open}
                    aria-label={open ? 'Close menu' : 'Open menu'}
                >
                    {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {open && (
                <nav className="border-t border-brand-silver/30 bg-brand-paper px-5 pb-6 pt-3 xl:hidden" aria-label="Mobile">
                    <ul className="flex flex-col divide-y divide-brand-silver/30">
                        {NAV.map((item) => (
                            <li key={item.to}>
                                <Link
                                    to={item.to}
                                    className="block py-3.5 text-base font-medium text-brand-ink transition-colors hover:text-brand-pink"
                                >
                                    {item.label}
                                </Link>
                                {item.children && (
                                    <ul className="pb-2 pl-4">
                                        {item.children.filter((c) => c.to !== item.to).map((c) => (
                                            <li key={c.to}>
                                                <Link to={c.to} className="block py-2 text-sm text-brand-ash hover:text-brand-pink">
                                                    {c.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                    <Link to="/book" className="btn-primary mt-4 w-full">
                        Book a call
                        <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                    </Link>
                </nav>
            )}
        </header>
    );
}
