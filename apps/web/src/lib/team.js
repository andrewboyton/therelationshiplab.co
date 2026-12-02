/**
 * team.js — people of The Relationship Lab.
 */

export const GEMMA_IMAGES = {
    lead: {
        src: 'https://horizons-cdn.hostinger.com/5d4a8272-be38-4f73-9cc8-01278fe862cb/6cca1fdfe803bf530c5e7393097f4237.png',
        alt: 'Gemma Nice outdoors among blue hydrangeas and delphiniums, wearing a one-shoulder blue dress and dangling earrings, hands lightly clasped',
        layout: 'Lead portrait: refined full-height column beside name, title, and pull quote',
    },
    context: {
        src: 'https://horizons-cdn.hostinger.com/5d4a8272-be38-4f73-9cc8-01278fe862cb/e8181ff48fdeec69ff2a5ca5e5e15bc1.png',
        alt: 'Gemma Nice in a black satin suit leaning against a gallery wall, holding a champagne flute, with figurative paintings behind her',
        layout: 'Portrait left / copy right for Who she works with and Her approach',
    },
    secondary: {
        src: 'https://horizons-cdn.hostinger.com/5d4a8272-be38-4f73-9cc8-01278fe862cb/5726a620eb66ab4d0f7fb5352eebca3a.png',
        alt: 'Gemma Nice in a black tailored jumpsuit standing with hands in pockets before framed intimate photographs on dark gallery walls, looking upward',
        layout: 'Wide editorial band above specialist focus and Lab role',
    },
    intimate: {
        src: 'https://horizons-cdn.hostinger.com/5d4a8272-be38-4f73-9cc8-01278fe862cb/07bc6e5e7ff9e4cb74bff4958bf618f6.png',
        alt: 'Close editorial portrait of Gemma Nice in black, looking upward in a dark gallery lined with framed couple photographs',
        layout: 'Inset portrait beside In Her Own Words',
    },
};

/** Primary portrait used on About cards and SEO/OG. */
export const GEMMA_PORTRAIT = GEMMA_IMAGES.lead.src;

export const TEAM = [
    {
        id: 'andrew-boyton',
        name: 'Andrew Boyton',
        role: 'Founder',
        titleLine:
            'Founder of The Relationship Lab | Creator of the R-Model | Counsellor & Psychotherapist',
        bio: 'Founder of The Relationship Lab and creator of the R-Model. Counsellor and psychotherapist since 2005.',
        portrait:
            'https://andrewboyton.com/andrew-boyton-counsellor-psychotherapist-leamington-spa.webp',
        portraitAlt:
            'Andrew Boyton, founder of The Relationship Lab and creator of the R-Model',
        href: '/about/andrew-boyton',
        pullQuote:
            'Relationships are the most complex thing people build together. The R-Model is my blueprint for building them well.',
        aboutAndrew:
            'Andrew Boyton is the founder of The Relationship Lab and the creator of the R-Model, a relational framework he developed and first copyrighted in 2019. He has supported individuals, couples and families as a counsellor and psychotherapist since 2005. He holds a Post Graduate Clinical Diploma and MSc from Middlesex University, trained in Transactional Analysis at The Berne Institute, and is an Individual Member of BACP. Alongside his clinical work he has around twenty years of experience in digital transformation across critical national infrastructure, financial services, automotive and defence, which shapes the Lab’s systems view of relationships.',
        credentials: [
            'Founder of The Relationship Lab and creator of the R-Model (first copyrighted 2019)',
            'Counsellor and psychotherapist since 2005',
            'Post Graduate Clinical Diploma and MSc, Middlesex University',
            'Transactional Analysis training at The Berne Institute',
            'Individual Member of BACP',
            'Around twenty years in digital transformation across critical national infrastructure, financial services, automotive and defence',
        ],
        expertise: [
            'The R-Model',
            'Relational psychology',
            'Counselling and psychotherapy',
            'Individuals, couples, families and groups',
            'Transactional Analysis',
            'Systems thinking in relationships',
        ],
        labRole: [
            'As the founder of The Relationship Lab, Andrew leads the development of the R-Model — the relational framework that underpins the Lab’s research, assessment and practice across individuals, couples, professionals and organisations.',
            'His combined clinical and systems background shapes the Lab’s distinctive approach: treating relationships as systems that can be understood, measured and built deliberately.',
        ],
    },
    {
        id: 'gemma-nice',
        name: 'Gemma Nice',
        role: 'Collaborator',
        titleLine:
            'Relationship Coach | Somatic Relationship & Intimacy Specialist | The Relationship Lab Collaborator',
        bio: 'Certified, multi-award-winning relationship and intimacy coach specialising in somatic approaches to connection, communication and intimate relationships.',
        pullQuote:
            'Certified, multi-award-winning relationship and intimacy coach specialising in somatic approaches to connection, communication and intimate relationships.',
        portrait: GEMMA_PORTRAIT,
        portraitAlt: GEMMA_IMAGES.lead.alt,
        images: GEMMA_IMAGES,
        href: '/about/gemma-nice',
        whoTheyWorkWithIntro:
            'Gemma works with individuals and couples who want to understand themselves and their relationships more deeply — particularly where stress, high performance, life circumstances or longstanding patterns have affected connection and intimacy.',
        whoTheyWorkWith: [
            'Individuals and couples',
            'Founders and executives',
            'Anyone seeking highly personalised support around relationship and intimacy',
        ],
        approachIntro: 'Gemma brings together three strands of practice:',
        approachStrands: [
            {
                title: 'Relationship coaching',
                detail: 'structured, goal-oriented support',
            },
            {
                title: 'Embodied awareness',
                detail: 'working with the body, not just the conversation',
            },
            {
                title: 'Nervous-system-informed practice',
                detail: 'understanding stress and safety as relational forces',
            },
        ],
        approachClosing:
            'This combination helps people move beyond simply talking about relationship difficulties, toward a deeper awareness of what is actually happening within themselves, their bodies, and their relationships.',
        approachPrinciple:
            'Relationships are experienced not only through what we think and say, but also through how we experience ourselves, other people, and the space between us.',
        expertise: [
            'Intimate relationships and sexuality',
            'Embodied connection',
            'Communication',
            'Relationship stress',
            'Nervous-system regulation',
            'Conscious relationship transition',
        ],
        expertiseNote:
            'She has a particular interest in how chronic stress and high-pressure lifestyles erode our capacity to connect — a theme that runs through much of her work with high-performing individuals and couples.',
        labRole: [
            'As a collaborator with The Relationship Lab, Gemma brings a specialist perspective to the wider R-Model community — complementing the work of consultants, trainers and supervisors applying relational thinking across personal, professional and organisational settings.',
            'Through this collaboration, Gemma contributes her experience to a wider community committed to developing greater understanding, awareness and capability in the field of relationships.',
        ],
        ownWords: [
            'The R-Model has given me a powerful new way of understanding what happens between people — and, importantly, what happens within us as we relate to others. As a coach working with intimacy and relationships, I find it opens up possibilities that go far beyond simply helping people communicate better. It gives us a way to explore the deeper patterns, needs and dynamics that shape how we connect, desire, respond and feel safe with one another.',
            "I'm an enthusiastic adopter of the R-Model because I can see its potential to enrich people's intimate lives as well as their wider relationships. I'm excited to be collaborating with The Relationship Lab to explore how the model can be developed further in both theory and practice, particularly in the field of intimacy and embodied relationship. For me, the R-Model is not just something to apply — it is a way of seeing relationships that continues to create new questions, new insights and new possibilities for the people I work with.",
        ],
    },
    {
        id: 'member-3',
        name: 'Team member 3',
        role: 'Role placeholder',
        bio: 'Bio placeholder.',
        portrait: null,
        portraitAlt: '',
        href: null,
    },
];

export function getTeamMember(id) {
    return TEAM.find((m) => m.id === id) || null;
}
