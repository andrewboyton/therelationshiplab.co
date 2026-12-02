import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PILLAR_META } from './PillarMotif';

const COLOR = {
    self: { text: 'text-brand-teal', bg: 'bg-brand-teal', soft: 'bg-brand-teal/10', border: 'border-brand-teal/30' },
    other: { text: 'text-brand-blue', bg: 'bg-brand-blue', soft: 'bg-brand-blue/10', border: 'border-brand-blue/30' },
    relationship: { text: 'text-brand-pink', bg: 'bg-brand-pink', soft: 'bg-brand-pink/10', border: 'border-brand-pink/30' },
};

/**
 * PillarGrid — the three R-Model pillars rendered as a consistent card row.
 * Used on the home page and the R-Model overview. `linkTo` makes each card a
 * link to its framework sub-page.
 */
export default function PillarGrid({ linkTo = true }) {
    return (
        <div className="grid gap-5 md:grid-cols-3">
            {PILLAR_META.map((p, i) => {
                const c = COLOR[p.key];
                const body = (
                    <>
                        <span className={`flex h-10 w-10 items-center justify-center rounded-full ${c.soft} ${c.text} font-display text-sm font-bold`}>
                            {i + 1}
                        </span>
                        <h3 className={`font-display mt-5 text-xl font-bold ${c.text}`}>{p.label}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">{p.blurb}</p>
                        {linkTo && (
                            <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${c.text}`}>
                                Explore
                                <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                            </span>
                        )}
                    </>
                );
                return linkTo ? (
                    <Link
                        key={p.key}
                        to={`/r-model/${p.key}`}
                        className={`card-rl group transition-all hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(35,44,52,0.08)] ${c.border}`}
                    >
                        {body}
                    </Link>
                ) : (
                    <div key={p.key} className={`card-rl ${c.border}`}>{body}</div>
                );
            })}
        </div>
    );
}
