import type { Project, FillerTile } from '../types'
import { SAMSUNG_EQ_CASE_STUDY } from './projects/samsungeq'

// Twelve shipped surfaces + the architecture "Studio" cottage, mapped onto the
// complexity (x) / audience (y) graph.
export const PROJECTS: Project[] = [
  // Q1 — Enterprise + Complex
  {
    id: 'impressio',
    effort: 4,
    ownership: 'lead',
    gx: 2,
    gy: 4,
    scale: 1.3,
    label: 'Impressio',
    sub: 'AEON ROBOT · 2024',
    glyph: 'robot',
    desc: 'End-to-end UX/UI flows for casting MIAs on the Aeon humanoid robot — desktop and tablet. Included the World AI Summit live demo and tablet casting interface.',
    tags: ['Enterprise', 'Robotics', 'Tablet', 'B2B'],
  },
  {
    id: 'izak',
    effort: 5,
    ownership: 'collab',
    gx: 6,
    gy: 4,
    scale: 1.5,
    height: 34, // capped below the featured trio so the gold-star towers own the skyline
    label: 'iZak',
    sub: 'SMART HOME · SOFTWARE UPDATES',
    glyph: 'scanner',
    desc: 'A TV-first smart home on NextGenTV: the screen the household shares runs the home, the phone sets it up, and software updates reach every device at once over broadcast. Product designer on the core team: research, IA, TV and mobile UI, the storyboard connecting iZak into Mo, and a LiDAR scanning feature.',
    tags: ['Enterprise', 'Smart Home', 'Spatial', 'UX Research', 'Mobile'],
    ogImage: '/IMAGES/izak-og.png',
    // Password-gated like the featured trio: only the teaser ships publicly;
    // the full study is encrypted at build (see src/data/lockedCaseStudies.ts).
    locked: true,
    teaser: {
      summary:
        'A smart home run from the screen the whole household shares. iZak puts home control on the TV, uses the phone for setup, and delivers software updates to every device at once over broadcast.',
      metric: { value: '3', label: 'design rounds to final screens' },
      role: 'Product Designer · core iZak team · research, IA, TV and mobile UI',
      highlights: [
        'Reframed the smart home around the whole household, not just the one person who installed the devices.',
        'Designed a TV-first experience with a mobile companion for setup, built on one model: Devices, Spaces and Playbooks.',
        'Turned broadcast software updates into something people can see and trust, instead of a chore they skip.',
        'Storyboarded how iZak connects into Mo, and designed a LiDAR room-scanning feature.',
      ],
      covers: [
        'Research, personas and the service blueprint',
        'Information architecture',
        'Key user flows on TV and mobile',
        'Three design iterations',
        'The interactive 3D home',
        'Business model and success metrics',
      ],
    },
  },
  {
    id: 'paas',
    effort: 5,
    ownership: 'collab',
    gx: 4,
    gy: 2,
    scale: 1.5,
    height: 52, // the tallest tower in the city — newest featured work
    footprint: 8,
    label: 'Ved',
    sub: 'CMS · DITA BUILDER',
    glyph: 'servers',
    featured: true,
    desc: 'Designed the structured-authoring canvas and Prompt-as-a-Service conversational UX for a DITA-enabled enterprise CMS that treats prompts as first-class, governed content.',
    tags: ['Enterprise', 'AI', 'B2B', 'Conversational UX', 'DITA', 'Design Systems'],
    locked: true,
    teaser: {
      summary:
        'A DITA CMS that makes structured authoring feel like writing a document — with AI assistance, content governance, and monetization built into one stack no competitor matches.',
      metric: { value: 'V2', label: 'CEO-approved, in engineering build' },
      role: 'Product Designer · lead on the authoring canvas · 2025',
      highlights: [
        'Designed the DITA Builder canvas — a three-panel workspace (outline tree, WYSIWYG editor, content blocks) that hides XML complexity without ever breaking structural validity.',
        'Shaped Prompt-as-a-Service: prompts treated as first-class, governed, monetizable content rather than throwaway text.',
        'Folded authoring, content governance, and monetization into one stack — a combination no competitor currently ships.',
        'V2 approved by the CEO and handed to engineering for build.',
      ],
      covers: [
        'The three-panel canvas',
        'Prompt-as-a-Service UX',
        'Content governance model',
        'Monetization design',
        'XML-abstraction decisions',
      ],
    },
    imageGroups: [
      {
        title: 'The canvas',
        layout: 'stack',
        images: [
          {
            src: '/IMAGES/CMS-2025-DITA.png',
            caption: 'DITA Builder canvas — a three-panel workspace with outline tree, WYSIWYG editor, and drag-and-drop content blocks. Author / XML / Relationship view toggling abstracts the XML without losing structural validity.',
          },
          {
            src: '/IMAGES/CMS-2025-DITA2.png',
            caption: 'Variety of Topics to choose from for enriched metadata — Concept, Task, Reference, Map, and Basic topic types paired with flexible layout options (Full Width, 2×1, 3×1, 2×2) for richly structured DITA authoring.',
          },
        ],
      },
    ],
  },
  {
    id: 'snaplogic',
    effort: 4,
    ownership: 'solo',
    gx: 2,
    gy: 2,
    scale: 1.35,
    height: 44, // featured — second-tallest after Ved
    label: 'SnapLogic',
    sub: 'DOCUMENTATION REVAMP',
    glyph: 'connector',
    featured: true,
    desc: "Rebuilt SnapLogic's 700-page enterprise documentation from a Confluence tree into a dual-navigation portal — browse by product or by task intent — cutting clicks-to-target by 40%.",
    tags: ['Enterprise', 'UX Research', 'B2B', 'Information Architecture', 'DITA', 'Responsive'],
    locked: true,
    teaser: {
      summary:
        "SnapLogic's enterprise docs lived on Confluence — never built for external product documentation. I rebuilt the experience around a dual-navigation system that lets users browse by product taxonomy or by task intent, reducing clicks-to-target by a validated 40%.",
      metric: { value: '40%', label: 'fewer clicks to target' },
      role: 'Solo Product Designer · UX Research → IA → UI · 2026',
      highlights: [
        'Rebuilt 700+ pages of enterprise documentation from a sprawling Confluence tree into a purpose-built product portal.',
        'Designed a dual-navigation system — browse by product taxonomy or by task intent — serving one source of content with zero duplication.',
        'Validated a 40% cut in clicks-to-target through task-based user research, not guesswork.',
        'Delivered a responsive, DITA-backed information architecture built to scale with the product.',
      ],
      covers: [
        'The research & findings',
        'Dual-navigation IA',
        'Before / after the Confluence tree',
        'The responsive system',
        'How the 40% was validated',
      ],
    },
    imageGroups: [
      {
        title: 'The portal',
        aspect: '1440 / 1024',
        images: [
          {
            src: '/IMAGES/Snaplogic-2026-internal page.png',
            caption: 'Internal documentation page — the dual-navigation system in context. Product taxonomy on the left, task-based browse on the right; both modes serve the same content without duplication.',
          },
        ],
      },
    ],
  },
  // Q2 — Enterprise + Simple
  {
    id: 'samsungeq',
    effort: 4,
    ownership: 'collab',
    gx: -2,
    gy: 2,
    scale: 1.05,
    label: 'Samsung EQ',
    sub: 'EMOTIONAL UX · SAMSUNG PRISM',
    glyph: 'heart',
    desc: 'A Samsung PRISM research programme with MIT ID Pune: four months on how Gen Z bonds with their phones, ending in eight emotional-design principles and a framework that maps them against levels of consciousness.',
    tags: ['Research', 'Emotional Design', 'Mobile', 'Framework'],
    ogImage: '/IMAGES/samsungeq-og.png',
    // Public rich case study — no password (see src/data/projects/samsungeq.ts).
    richCaseStudy: SAMSUNG_EQ_CASE_STUDY,
  },
  {
    id: 'holacracy',
    effort: 3,
    ownership: 'collab',
    gx: -4,
    gy: 4,
    scale: 1.15,
    label: 'Holacracy',
    sub: 'INTERNAL TOOLING',
    glyph: 'circles',
    desc: 'Internal tooling for self-organising teams — circles, roles, tensions, and governance workflows. Where org design meets product design.',
    tags: ['Enterprise', 'Internal', 'Governance'],
  },
  {
    id: 'kya',
    effort: 3,
    ownership: 'lead',
    gx: -2,
    gy: 4,
    scale: 1.05,
    label: 'KYA',
    sub: 'DOCUMENT WORKFLOW',
    glyph: 'docs',
    desc: 'Know-your-anything: document workflow and management surfaces for enterprise compliance teams. Information architecture, flows, and UI design.',
    tags: ['Enterprise', 'Documents', 'Workflow'],
  },
  // Q4 — Consumer + Complex
  {
    id: 'amplyfund',
    effort: 3,
    ownership: 'collab',
    gx: 2,
    gy: -2,
    scale: 1.1,
    label: 'Amplyfund',
    sub: 'TV · FUNDRAISING',
    glyph: 'tv',
    desc: 'TV UI redesign for a crowdfunding and fundraising platform. Addressed core usability friction, updated design system alignment, and improved onboarding flows.',
    tags: ['Consumer', 'TV', 'Fundraising'],
  },
  {
    id: 'voteiq',
    effort: 4,
    ownership: 'collab',
    gx: 4,
    gy: -4,
    scale: 1.35,
    label: 'Vote IQ',
    sub: 'TV + WEB · CIVICS',
    glyph: 'ballot',
    desc: 'Civic engagement product spanning TV and web. Persona-based user flows for first-time voters; collaborated with Khushi and Cherry throughout design and research.',
    tags: ['Consumer', 'TV', 'Web', 'Politics'],
  },
  // Q3 — Consumer + Simple
  {
    id: 'mo',
    effort: 2,
    ownership: 'support',
    gx: -2,
    gy: -2,
    scale: 1.0,
    label: 'Circlehealth',
    sub: 'MOBILE · HEALTHCARE',
    glyph: 'heart',
    desc: 'Information architecture and UX/UI prototyping for a consumer healthcare app. Internal pilot — attended CEO and Head of Design reviews, supported QA handoff.',
    tags: ['Consumer', 'Mobile', 'Healthcare'],
  },
  {
    id: 'clink',
    effort: 2,
    ownership: 'collab',
    gx: -4,
    gy: -2,
    scale: 0.85,
    label: 'Clink',
    sub: 'UI REDESIGN',
    glyph: 'bubble',
    desc: 'UI redesign alongside Moon and Ritesh. Onboarded Ritesh to the design team, led refinement sessions, and shaped the overall visual direction.',
    tags: ['Consumer', 'Mobile', 'Social'],
  },
  {
    id: 'revee',
    effort: 5,
    ownership: 'lead',
    gx: 4,
    gy: -2,
    scale: 1.4,
    height: 40, // featured — towers over the consumer side
    label: 'Revee & Mo',
    sub: 'TV SUPER APPS · CES 2024',
    glyph: 'tv',
    featured: true,
    desc: 'End-to-end design of two smart-TV apps in a 12-app suite: Mo, a community home screen, and Revee, adaptive streaming with non-interruptive advertising. Showcased at CES 2024.',
    tags: ['Consumer', 'TV', 'Information Architecture', 'Lean-Back UX', 'Smart TV'],
    locked: true,
    teaser: {
      summary:
        'Two apps that reclaim the TV home screen for local communities and replace interruptive advertising with contextual companion experiences — part of a 12-app MIAs suite shown at CES 2024 and handed off for partnership.',
      metric: { value: 'CES 2024', label: 'showcased · Las Vegas' },
      role: 'Lead Designer · end-to-end · 2 of a 12-app suite · 2024',
      highlights: [
        'Designed two smart-TV apps end to end — Mo, a community-first home screen, and Revee, adaptive streaming.',
        'Replaced interruptive advertising with contextual, non-interruptive companion experiences that respect lean-back viewing.',
        'Built for the ten-foot TV experience across a coherent 12-app MIAs system.',
        'Showcased at CES 2024 in Las Vegas and handed off for partnership.',
      ],
      covers: [
        'Lean-back TV patterns',
        'The community home screen',
        'The non-interruptive ad model',
        'The 12-app system',
        'The CES handoff',
      ],
    },
    imageGroups: [
      {
        title: 'Mo',
        aspect: '4 / 3',
        images: [
          {
            src: '/IMAGES/Mo-2024-Home.png',
            caption: 'Home screen — a personalised daily hub: community greeting, real-time local updates, and cross-app "pick up where you left off" continuity.',
          },
          {
            src: '/IMAGES/Mo-2024-Map.png',
            caption: 'Map view — location-aware discovery of nearby community events, venues, and services, navigable with the TV remote.',
          },
        ],
      },
      {
        title: 'Revee',
        aspect: '16 / 9',
        images: [
          {
            src: '/IMAGES/Revee-2024-epg.png',
            caption: 'EPG — the Electronic Programme Guide surfaces live, catch-up, and on-demand content in a single lean-back scroll. Focus states scale the active tile so it reads clearly from 10 feet.',
          },
          {
            src: '/IMAGES/Revee-2024-Banner.png',
            caption: 'Companion banner ad — thematically matched creative sits beside the video stream, not over it. Viewers can engage or dismiss without the playback ever pausing.',
          },
          {
            src: '/IMAGES/Revee-2024-Interactive-Ad.png',
            caption: 'Interactive ad unit — an opt-in overlay that lets brands go deeper (product details, save-to-wishlist, QR to phone) while content continues in the background.',
          },
        ],
      },
    ],
  },
  // Easter egg — Architecture
  {
    id: 'arch',
    effort: 4,
    ownership: 'solo',
    gx: 6,
    gy: 6,
    scale: 1.1,
    label: 'Studio',
    sub: 'ARCHITECTURE · RES.',
    glyph: 'cottage',
    height: 8,
    roofStyle: 'pitched',
    desc: 'Residential architectural practice — the quiet cottage at the far edge of the map. Prachi brings the same spatial thinking she applies to physical buildings to every digital surface she designs.',
    tags: ['Architecture', 'Residential', 'Spatial'],
  },
]

// Decorative grass/rock patches that round out the empty quadrant corners.
export const FILLER: FillerTile[] = [
  { id: 'f0', gx: -6, gy: 2, glyph: 'trees' },
  { id: 'f1', gx: -6, gy: 4, glyph: 'rocks' },
  { id: 'f2', gx: -6, gy: -2, glyph: 'trees' },
  { id: 'f3', gx: -6, gy: -4, glyph: 'trees' },
  { id: 'f4', gx: 4, gy: 6, glyph: 'trees' },
  { id: 'f5', gx: -4, gy: 6, glyph: 'rocks' },
  { id: 'f6', gx: 6, gy: -6, glyph: 'trees' },
  { id: 'f7', gx: 4, gy: -6, glyph: 'rocks' },
  { id: 'f8', gx: -4, gy: -6, glyph: 'trees' },
  { id: 'f9', gx: 5, gy: 5, glyph: 'trees' },
]
