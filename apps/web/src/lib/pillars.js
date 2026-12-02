/**
 * pillars.js — content data for the three R-Model pillars. Placeholder copy,
 * structured so the editorial team can drop in final text without touching
 * components.
 */
export const PILLAR_CONTENT = {
    self: {
        key: 'self',
        name: 'Self',
        color: 'brand-teal',
        headline: 'The internal system',
        lede: 'Awareness, regulation, and the narrative you bring into every relationship. The Self system is where every connection starts — and where it can be strengthened first.',
        sections: [
            { h: 'Awareness', body: 'Placeholder: the capacity to notice what is happening inside you — emotion, sensation, impulse — before it becomes action. The first lever in the R-Model.' },
            { h: 'Regulation', body: 'Placeholder: the ability to stay with difficulty long enough to respond rather than react. A trainable skill, not a fixed trait.' },
            { h: 'Narrative', body: 'Placeholder: the story you tell yourself about who you are in close relationships. Coherent narratives make for sturdier connections.' },
        ],
        outcomes: [
            'A clearer read on your own emotional patterns',
            'Practical regulation tools for high-stakes moments',
            'A more coherent relational self-narrative',
        ],
    },
    other: {
        key: 'other',
        name: 'Other',
        color: 'brand-blue',
        headline: 'The interpersonal system',
        lede: 'Attunement, communication, and repair. The Other system is the engine of every two-person relationship — partnership, parenting, or collaboration.',
        sections: [
            { h: 'Attunement', body: 'Placeholder: sensing the other person’s state accurately and being sensed in return. The substrate of trust.' },
            { h: 'Communication', body: 'Placeholder: sending and receiving meaning without distortion. More structure than eloquence.' },
            { h: 'Repair', body: 'Placeholder: the ability to reconnect after rupture. The single strongest predictor of relationship longevity in the research.' },
        ],
        outcomes: [
            'More accurate attunement under pressure',
            'Clearer, lower-distortion communication',
            'Faster, more reliable repair after conflict',
        ],
    },
    relationship: {
        key: 'relationship',
        name: 'Relationship',
        color: 'brand-pink',
        headline: 'The shared system',
        lede: 'Structure, rhythm, and shared meaning. The Relationship system is the architecture two or more people build together — and it holds the other two.',
        sections: [
            { h: 'Structure', body: 'Placeholder: the explicit and implicit agreements that hold a relationship together. Roles, boundaries, and decision-making.' },
            { h: 'Rhythm', body: 'Placeholder: the recurring patterns — rituals, check-ins, cycles — that keep a relationship regulated over time.' },
            { h: 'Shared meaning', body: 'Placeholder: the purpose and values that make the relationship more than the sum of its logistics.' },
        ],
        outcomes: [
            'Clearer structure and agreements',
            'Healthier recurring rhythms',
            'A shared sense of purpose',
        ],
    },
};

export const PILLAR_ORDER = ['self', 'other', 'relationship'];
