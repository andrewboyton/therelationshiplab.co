/**
 * services.js — content data for the three service tracks. Placeholder copy
 * and pricing; final copy, pricing, and booking details to be supplied.
 */
export const SERVICES = {
    individuals: {
        key: 'individuals',
        name: 'Individuals',
        pillar: 'self',
        color: 'brand-teal',
        eyebrow: 'For individuals',
        lede: 'One-to-one relational work on the Self system — the internal foundation every relationship is built on.',
        includes: [
            'R-Model Assessment and debrief',
            'Awareness and regulation practice',
            'Relational narrative work',
            'A targeted personal plan',
        ],
        forWhom: 'Placeholder: adults navigating a significant relationship transition, a repeating pattern, or a sense that their own internal system is the leverage point.',
        format: 'Placeholder: 1:1 sessions, in person or by video. Typically a structured engagement of 6–10 sessions.',
        pricing: 'Placeholder — pricing to be confirmed',
    },
    couples: {
        key: 'couples',
        name: 'Couples',
        pillar: 'other',
        color: 'brand-blue',
        eyebrow: 'For couples',
        lede: 'Two-person work on the Other system — attunement, communication, and repair, the engine of every partnership.',
        includes: [
            'Joint R-Model Assessment',
            'Attunement and communication mapping',
            'Repair protocol practice',
            'A shared relationship plan',
        ],
        forWhom: 'Placeholder: couples at any stage — strengthening, repairing, or re-structuring their relationship.',
        format: 'Placeholder: joint sessions with optional individual check-ins, in person or by video.',
        pricing: 'Placeholder — pricing to be confirmed',
    },
    professionals: {
        key: 'professionals',
        name: 'Professionals',
        pillar: 'relationship',
        color: 'brand-pink',
        eyebrow: 'For professionals',
        lede: 'Placeholder: support, training, and accreditation for practitioners and clinicians applying the R-Model in their own work with clients.',
        includes: [
            'Placeholder: R-Model practitioner training',
            'Placeholder: Supervision and case consultation',
            'Placeholder: Accreditation pathway',
            'Placeholder: Practitioner community access',
        ],
        forWhom: 'Placeholder: therapists, coaches, clinicians, and relational practitioners seeking to integrate the R-Model into their practice. Final audience definition to be supplied.',
        format: 'Placeholder: training cohorts, individual supervision, and accreditation modules. Format and schedule to be confirmed.',
        pricing: 'Placeholder — pricing to be confirmed',
    },
    organisations: {
        key: 'organisations',
        name: 'Organisations',
        pillar: 'relationship',
        color: 'brand-pink',
        eyebrow: 'For organisations',
        lede: 'Relational leadership and team work on the Relationship system — the shared architecture that holds a culture together under pressure.',
        includes: [
            'Team R-Model diagnostic',
            'Relational leadership coaching',
            'Structure and rhythm design',
            'Shared-meaning and culture work',
        ],
        forWhom: 'Placeholder: leadership teams, people functions, and organisations investing in relational culture as a performance lever.',
        format: 'Placeholder: workshops, team diagnostics, and leadership coaching. Scoped to the organisation.',
        pricing: 'Placeholder — scoped engagement, pricing to be confirmed',
    },
};

export const SERVICE_ORDER = ['individuals', 'couples', 'professionals', 'organisations'];
