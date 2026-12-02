import React from 'react';

/**
 * PillarMotif — the single reusable visual for the R-Model's three pillars
 * (Self · Other · Relationship). Used identically on the home page, the
 * R-Model overview, the three framework sub-pages, and the services grid.
 *
 * Props:
 *  - active: 'self' | 'other' | 'relationship' | undefined
 *      when set, the named pillar is emphasised and the others dimmed.
 *  - className: wrapper sizing.
 */
const PILLARS = {
    self: { color: 'var(--pillar-self, #2f9e94)', label: 'Self' },
    other: { color: 'var(--pillar-other, #0a5c8f)', label: 'Other' },
    relationship: { color: 'var(--pillar-relationship, #ed2a7b)', label: 'Relationship' },
};

export const PILLAR_META = [
    { key: 'self', ...PILLARS.self, blurb: 'The internal system — awareness, regulation, narrative.' },
    { key: 'other', ...PILLARS.other, blurb: 'The interpersonal system — attunement, communication, repair.' },
    { key: 'relationship', ...PILLARS.relationship, blurb: 'The shared system — structure, rhythm, shared meaning.' },
];

export default function PillarMotif({ active, className = '' }) {
    // Triangle vertices in a 320x280 viewBox.
    const nodes = {
        self: { x: 160, y: 52 },
        other: { x: 268, y: 222 },
        relationship: { x: 52, y: 222 },
    };

    const dim = (key) => (active && active !== key ? 0.32 : 1);

    return (
        <svg
            viewBox="0 0 320 300"
            className={`h-auto w-full ${className}`}
            role="img"
            aria-label="The R-Model: three interconnected pillars — Self, Other, and Relationship."
        >
            {/* connecting structure */}
            <g stroke="#232c34" strokeWidth="1.5" strokeOpacity="0.18">
                <line x1={nodes.self.x} y1={nodes.self.y} x2={nodes.other.x} y2={nodes.other.y} />
                <line x1={nodes.other.x} y1={nodes.other.y} x2={nodes.relationship.x} y2={nodes.relationship.y} />
                <line x1={nodes.relationship.x} y1={nodes.relationship.y} x2={nodes.self.x} y2={nodes.self.y} />
            </g>
            {/* centre mark */}
            <circle cx="160" cy="165" r="3" fill="#232c34" opacity="0.25" />

            {Object.entries(nodes).map(([key, { x, y }]) => {
                const p = PILLARS[key];
                const isActive = active === key;
                return (
                    <g key={key} opacity={dim(key)} style={{ transition: 'opacity 0.4s ease' }}>
                        <circle
                            cx={x}
                            cy={y}
                            r={isActive ? 40 : 34}
                            fill={p.color}
                            fillOpacity={isActive ? 1 : 0.92}
                            style={{ transition: 'r 0.3s ease' }}
                        />
                        <circle cx={x} cy={y} r={isActive ? 40 : 34} fill="none" stroke="#fff" strokeWidth="2" strokeOpacity="0.5" />
                        <text
                            x={x}
                            y={y + 5}
                            textAnchor="middle"
                            fontFamily="Source Serif 4, Georgia, serif"
                            fontSize="15"
                            fontWeight="600"
                            fill="#ffffff"
                        >
                            {p.label}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}
