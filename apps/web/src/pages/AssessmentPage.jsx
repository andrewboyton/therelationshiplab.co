import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, ArrowLeft, Check, RotateCcw } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import PillarMotif from '@/components/PillarMotif';
import {
    ASSESSMENT_QUESTIONS,
    scoreAssessment,
    PILLAR_LABELS,
    TRACK_RECOMMENDATIONS,
} from '@/lib/assessmentScoring';
import { SITE, organizationJsonLd, breadcrumbJsonLd } from '@/lib/site';

const SCALE = [
    { v: 1, label: 'Strongly disagree' },
    { v: 2, label: 'Disagree' },
    { v: 3, label: 'Neutral' },
    { v: 4, label: 'Agree' },
    { v: 5, label: 'Strongly agree' },
];

const PILLAR_COLOR = {
    self: { text: 'text-brand-teal', bar: 'bg-brand-teal' },
    other: { text: 'text-brand-blue', bar: 'bg-brand-blue' },
    relationship: { text: 'text-brand-pink', bar: 'bg-brand-pink' },
};

export default function AssessmentPage() {
    const [step, setStep] = useState(0); // 0..N-1 questions, then result
    const [answers, setAnswers] = useState({});
    const [result, setResult] = useState(null);

    const total = ASSESSMENT_QUESTIONS.length;
    const isResult = result !== null;
    const q = ASSESSMENT_QUESTIONS[step];

    const choose = (v) => {
        const nextAnswers = { ...answers, [q.id]: v };
        setAnswers(nextAnswers);
        if (step < total - 1) {
            setStep((s) => s + 1);
        } else {
            setResult(scoreAssessment(nextAnswers));
        }
    };

    const back = () => {
        if (isResult) { setResult(null); setStep(total - 1); return; }
        if (step > 0) setStep((s) => s - 1);
    };

    const restart = () => {
        setAnswers({}); setStep(0); setResult(null);
    };

    const progress = isResult ? 100 : Math.round((step / total) * 100);
    const trail = [
        { label: 'Home', to: '/' },
        { label: 'Assessment', to: '/assessment' },
    ];
    const title = `The R-Model Assessment | ${SITE.name}`;
    const description = 'A short, guided assessment that maps your relationship to the three R-Model pillars — Self, Other, Relationship — and recommends where to begin. Takes under three minutes.';

    return (
        <div className="min-h-screen bg-brand-paper text-brand-ink">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE.url}/assessment`} />
            </Helmet>
            <Seo title={title} description={description} url={`${SITE.url}/assessment`} siteName={SITE.name} />
            <JsonLd data={[organizationJsonLd(), breadcrumbJsonLd(trail)]} />
            <Header />
            <main>
                <Breadcrumbs trail={trail} />

                <section className="section">
                    <div className="mx-auto max-w-3xl px-5 md:px-8">
                        <Reveal className="text-center">
                            <p className="eyebrow text-brand-pink">The R-Model Assessment</p>
                            <h1 className="font-display mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-ink md:text-5xl">
                                Where is your relationship strongest?
                            </h1>
                            <p className="font-serif-accent mx-auto mt-4 max-w-xl text-lg leading-relaxed text-brand-ink/70">
                                Six statements. Under three minutes. An instant map of your
                                Self, Other, and Relationship systems — and a clear next step.
                            </p>
                        </Reveal>

                        <div className="mt-10 overflow-hidden rounded-2xl border border-brand-silver/40 bg-white shadow-[0_2px_8px_rgba(35,44,52,0.05)]">
                            {/* progress */}
                            <div className="h-1.5 w-full bg-brand-mist" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                                <div className="h-full bg-brand-pink transition-all duration-300" style={{ width: `${progress}%` }} />
                            </div>

                            <div className="p-7 md:p-10">
                                {!isResult ? (
                                    <div>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <p className="eyebrow text-brand-ash">
                                                {PILLAR_LABELS[q.pillar]} system
                                            </p>
                                            <span className="text-xs font-bold uppercase tracking-widest text-brand-ash">
                                                {step + 1} / {total}
                                            </span>
                                        </div>
                                        <h2 className="font-display mt-4 text-xl font-bold leading-snug text-brand-ink md:text-2xl">
                                            {q.prompt}
                                        </h2>

                                        <div className="mt-7 grid gap-2.5">
                                            {SCALE.map((opt) => {
                                                const selected = answers[q.id] === opt.v;
                                                return (
                                                    <button
                                                        key={opt.v}
                                                        type="button"
                                                        onClick={() => choose(opt.v)}
                                                        aria-pressed={selected}
                                                        className={`flex min-h-[52px] items-center gap-4 rounded-lg border px-4 text-left text-sm font-semibold transition-all active:scale-[0.99] ${
                                                            selected
                                                                ? 'border-brand-pink bg-[#fde9f2] text-brand-pink'
                                                                : 'border-border bg-white text-brand-ink hover:border-brand-silver hover:bg-brand-mist/50'
                                                        }`}
                                                    >
                                                        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs ${selected ? 'border-brand-pink bg-brand-pink text-white' : 'border-brand-silver text-brand-ash'}`}>
                                                            {opt.v}
                                                        </span>
                                                        {opt.label}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        <div className="mt-8 flex items-center justify-between">
                                            {step > 0 ? (
                                                <button type="button" onClick={back} className="btn-ghost">
                                                    <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
                                                    Back
                                                </button>
                                            ) : <span />}
                                            <p className="text-xs text-brand-ash">
                                                {Object.keys(answers).length} of {total} answered
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <Result result={result} onRestart={restart} onBack={back} />
                                )}
                            </div>
                        </div>

                        {!isResult && (
                            <p className="mt-5 text-center text-xs text-brand-ash">
                                This is an informational self-reflection tool, not a clinical
                                assessment. Placeholder items pending the validated R-Model item set.
                            </p>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

function Result({ result, onRestart, onBack }) {
    const { scores, dominant, track } = result;
    const order = ['self', 'other', 'relationship'];
    const c = PILLAR_COLOR[dominant];

    return (
        <div className="text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-green/10 text-brand-green">
                <Check className="h-6 w-6" strokeWidth={2.4} />
            </span>
            <h2 className="font-display mt-5 text-2xl font-bold text-brand-ink md:text-3xl">
                Your leverage point: <span className={c.text}>{PILLAR_LABELS[dominant]}</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-ink/70">
                {track.blurb}
            </p>

            {/* scores */}
            <div className="mt-8 space-y-3 text-left">
                {order.map((p) => {
                    const pc = PILLAR_COLOR[p];
                    return (
                        <div key={p}>
                            <div className="flex items-center justify-between text-sm font-semibold">
                                <span className={pc.text}>{PILLAR_LABELS[p]}</span>
                                <span className="font-mono-rl text-brand-ink/60">{scores[p]}%</span>
                            </div>
                            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-brand-mist">
                                <div className={`h-full rounded-full ${pc.bar} transition-all duration-700`} style={{ width: `${scores[p]}%` }} />
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mx-auto mt-8 max-w-xs">
                <PillarMotif active={dominant} />
            </div>

            {/* recommended next step — single primary CTA */}
            <div className="mt-8 rounded-xl border border-brand-silver/40 bg-brand-mist/50 p-6 text-left">
                <p className="eyebrow text-brand-ash">Recommended track</p>
                <p className="font-display mt-2 text-lg font-bold text-brand-ink">{track.label}</p>
                <Link to={track.to} className="btn-primary mt-4 w-full">
                    Explore the track
                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                </Link>
                <Link to="/book" className="btn-ghost mt-3 w-full justify-center">
                    Or book a call
                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                </Link>
            </div>

            <button type="button" onClick={onRestart} className="btn-ghost mt-6 mx-auto">
                <RotateCcw className="h-4 w-4" strokeWidth={2.2} />
                Retake the assessment
            </button>
        </div>
    );
}
