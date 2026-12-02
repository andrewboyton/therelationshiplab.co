import React from 'react';
import Reveal from '@/components/Reveal';

/**
 * PageHero — the consistent header block every interior page opens with.
 * One H1 per page, eyebrow kicker, optional lede, optional primary CTA.
 */
export default function PageHero({ eyebrow, title, lede, children, align = 'left' }) {
    const centered = align === 'center';
    return (
        <section className={`border-b border-brand-silver/30 bg-brand-paper pt-12 md:pt-16`}>
            <div className="mx-auto max-w-6xl px-5 pb-14 md:px-8 md:pb-20">
                <Reveal className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
                    {eyebrow && <p className="eyebrow text-brand-pink">{eyebrow}</p>}
                    <h1 className="font-display mt-3 text-4xl font-bold leading-[1.05] tracking-tight text-brand-ink md:text-6xl">
                        {title}
                    </h1>
                    {lede && (
                        <p className="font-serif-accent mt-5 text-xl leading-relaxed text-brand-ink/70 md:text-2xl">
                            {lede}
                        </p>
                    )}
                    {children && <div className={`mt-8 ${centered ? 'flex justify-center' : ''}`}>{children}</div>}
                </Reveal>
            </div>
        </section>
    );
}
