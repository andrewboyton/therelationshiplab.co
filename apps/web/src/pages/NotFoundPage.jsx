import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Seo from '@/components/Seo';
import { SITE } from '@/lib/site';

export default function NotFoundPage() {
    const title = `Page not found | ${SITE.name}`;
    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content="The page you were looking for could not be found." />
                <meta name="robots" content="noindex" />
            </Helmet>
            <Seo title={title} description="The page you were looking for could not be found." url={`${SITE.url}/404`} siteName={SITE.name} />
            <Header />
            <main className="flex min-h-[70dvh] items-center">
                <div className="mx-auto max-w-xl px-5 text-center md:px-8">
                    <p className="eyebrow text-brand-pink">404</p>
                    <h1 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                        We couldn’t find that page
                    </h1>
                    <p className="font-serif-accent mt-4 text-lg leading-relaxed text-brand-ink/70">
                        The link may have moved. Try the home page, or take the R-Model Assessment.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Link to="/" className="btn-primary">
                            Back to home
                            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                        </Link>
                        <Link to="/assessment" className="btn-outline">
                            Take the Assessment
                        </Link>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
