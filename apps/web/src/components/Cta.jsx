import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

/**
 * Cta — the single shared call-to-action band. One primary action per page.
 *
 * Props:
 *  - title, body
 *  - cta: { label, to }   primary action (Link)
 *  - variant: 'light' | 'dark' | 'accent'
 */
export default function Cta({
    title = 'Take the next step',
    body = 'Book a confidential consultation to see how the R-Model applies to your situation.',
    cta = { label: 'Book a call', to: '/book' },
    variant = 'dark',
}) {
    const styles = {
        dark: 'bg-brand-deep text-white',
        light: 'bg-white text-brand-ink border border-brand-silver/40',
        accent: 'bg-brand-pink text-white',
    }[variant];

    const btn =
        variant === 'dark'
            ? 'bg-brand-pink text-white hover:bg-brand-pink/90'
            : variant === 'accent'
            ? 'bg-white text-brand-pink hover:bg-white/90'
            : 'bg-brand-pink text-white hover:bg-brand-pink/90';

    return (
        <section className="section">
            <div className="mx-auto max-w-6xl px-5 md:px-8">
                <Reveal>
                    <div className={`flex flex-col items-start gap-6 rounded-xl p-8 md:flex-row md:items-center md:justify-between md:p-12 ${styles}`}>
                        <div className="max-w-2xl">
                            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                                {title}
                            </h2>
                            <p className={`mt-3 text-base leading-relaxed ${variant === 'dark' ? 'text-white/75' : variant === 'accent' ? 'text-white/85' : 'text-brand-ink/70'}`}>
                                {body}
                            </p>
                        </div>
                        <Link to={cta.to} className={`btn min-h-[52px] shrink-0 px-8 py-3.5 text-base ${btn}`}>
                            {cta.label}
                            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
