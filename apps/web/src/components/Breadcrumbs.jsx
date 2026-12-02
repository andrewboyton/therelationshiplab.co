import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Breadcrumbs — consistent navigation between the R-Model overview and its
 * sub-pages, and between Services overview and its tracks.
 */
export default function Breadcrumbs({ trail = [] }) {
    return (
        <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-5 pt-6 md:px-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-brand-ash">
                {trail.map((crumb, i) => {
                    const last = i === trail.length - 1;
                    return (
                        <li key={crumb.to} className="flex items-center gap-1.5">
                            {last ? (
                                <span className="text-brand-ink" aria-current="page">
                                    {crumb.label}
                                </span>
                            ) : (
                                <Link to={crumb.to} className="transition-colors hover:text-brand-pink">
                                    {crumb.label}
                                </Link>
                            )}
                            {!last && <ChevronRight className="h-3 w-3 text-brand-silver" strokeWidth={2.4} />}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
