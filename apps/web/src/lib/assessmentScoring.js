/**
 * assessmentScoring.js — the R-Model Assessment scoring logic, kept in its
 * own isolated module so it can be reused or migrated independently of the
 * UI. Pure functions, no React, no DOM.
 *
 * The assessment maps answers to three pillars — Self, Other, Relationship —
 * and returns the dominant pillar plus a recommended service track and a
 * normalised 0–100 strength per pillar.
 *
 * NOTE: questions and weights are placeholders pending the clinical lead's
 * validated item set. The shape of the API is final.
 */

export const PILLARS = ['self', 'other', 'relationship'];

export const ASSESSMENT_QUESTIONS = [
    {
        id: 'q1',
        prompt: 'When tension rises, I can usually name what I am feeling before I act on it.',
        pillar: 'self',
    },
    {
        id: 'q2',
        prompt: 'I can sense my partner’s / colleague’s mood even when little is said.',
        pillar: 'other',
    },
    {
        id: 'q3',
        prompt: 'We have clear rhythms and agreements that hold our relationship together.',
        pillar: 'relationship',
    },
    {
        id: 'q4',
        prompt: 'I understand the story I tell myself about who I am in close relationships.',
        pillar: 'self',
    },
    {
        id: 'q5',
        prompt: 'When we disagree, we can repair and reconnect within a day.',
        pillar: 'other',
    },
    {
        id: 'q6',
        prompt: 'We share a sense of purpose that goes beyond logistics and tasks.',
        pillar: 'relationship',
    },
];

// 1–5 Likert; higher agreement = stronger pillar.
const SCALE_MAX = 5;

/**
 * scoreAssessment — given a map of { questionId: answer (1..5) }, returns:
 *  {
 *    scores: { self, other, relationship }   // 0–100
 *    dominant: 'self' | 'other' | 'relationship'
 *    track:   recommended service track slug
 *  }
 */
export function scoreAssessment(answers) {
    const raw = { self: 0, other: 0, relationship: 0 };
    const count = { self: 0, other: 0, relationship: 0 };

    ASSESSMENT_QUESTIONS.forEach((q) => {
        const a = Number(answers[q.id]);
        if (!a || a < 1 || a > SCALE_MAX) return;
        raw[q.pillar] += a;
        count[q.pillar] += 1;
    });

    const scores = {};
    PILLARS.forEach((p) => {
        const max = (count[p] || 0) * SCALE_MAX;
        scores[p] = max > 0 ? Math.round((raw[p] / max) * 100) : 0;
    });

    const dominant = PILLARS.reduce((best, p) =>
        scores[p] > scores[best] ? p : best, PILLARS[0]);

    const track = TRACK_RECOMMENDATIONS[dominant];

    return { scores, dominant, track };
}

export const TRACK_RECOMMENDATIONS = {
    self: {
        slug: 'individuals',
        label: 'Individual work',
        blurb: 'Your Self system is the leverage point. The Individuals track builds awareness, regulation, and narrative coherence.',
        to: '/services/individuals',
    },
    other: {
        slug: 'couples',
        label: 'Couples',
        blurb: 'Your interpersonal system is the leverage point. The Couples track strengthens attunement, communication, and repair.',
        to: '/services/couples',
    },
    relationship: {
        slug: 'organisations',
        label: 'Relationship structure',
        blurb: 'Your shared system is the leverage point. Structure, rhythm, and shared meaning work the same way for couples, families, and teams.',
        to: '/services/organisations',
    },
};

export const PILLAR_LABELS = {
    self: 'Self',
    other: 'Other',
    relationship: 'Relationship',
};
