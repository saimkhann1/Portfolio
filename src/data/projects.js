export const projectsData = [
  {
    id: 'smart-clinical-services',
    number: '01',
    featured: true,
    category: 'Full-Stack SaaS',
    categories: ['All', 'Full-Stack SaaS'],
    title: 'AI-Based Smart Clinical Services Management System',
    shortLabel: 'HEALTHCARE OPERATIONS • BILINGUAL TRIAGE',
    summary:
      'Full-stack healthcare operations platform streamlining patient appointments, doctor schedules, and clinical records, integrated with a bilingual (English & Roman Urdu) AI patient triage assistant.',
    problem:
      'Outpatient clinics often rely on manual registers and fragmented messaging, causing double-booked doctor slots, missing patient histories, and intake friction for non-English-speaking patients.',
    solution:
      'Built a centralized Inertia/Laravel web application with isolated Admin, Doctor, and Patient portals, strict server-side schedule conflict guards, and an AI-assisted triage chat supporting both English and Roman Urdu.',
    stack: ['Laravel', 'Vue.js', 'Inertia.js', 'MySQL', 'Gemini API', 'Tailwind CSS'],
    github: 'https://github.com/saimkhann1/AI-Smart-Clinic',
    live: null,
    liveLabel: 'Case Study Only',
    mockupType: 'clinic',
    metrics: [
      { label: 'Portals', value: '3 RBAC Roles' },
      { label: 'Triage Languages', value: 'EN / Roman Urdu' },
      { label: 'Booking Guard', value: 'Zero Overlap' },
    ],
    caseStudy: {
      overview:
        'Designed and engineered to replace ad-hoc clinic spreadsheets with a structured multi-role web system. Every clinical workflow—from patient symptom intake to doctor consultation notes—runs over a normalized MySQL schema enforced by Laravel policies.',
      architectureHighlights: [
        {
          title: 'Role-Based Portals (Admin, Doctor, Patient)',
          detail:
            'Middleware and Laravel Policy gates scope every Inertia response and mutation strictly to the authenticated role, preventing cross-patient record leakage or unauthorized schedule edits.',
        },
        {
          title: 'Automated Appointment Conflict Validation',
          detail:
            'Composite time-slot checks verify doctor availability windows, buffer durations, and existing active bookings inside database transactions before confirming an appointment.',
        },
        {
          title: 'Bilingual Conversational Assistant Architecture',
          detail:
            'A structured prompt pipeline powered by the Gemini API parses free-form English and Roman Urdu symptom descriptions, extracts urgency cues, and suggests the appropriate clinic department.',
        },
        {
          title: 'Normalized MySQL Schema',
          detail:
            'Separate relational tables for users, doctors, specializations, schedules, appointments, and triage transcripts with foreign-key constraints and indexed lookup columns.',
        },
      ],
      schemaSnippet: `patients ──< appointments >── doctors
                 │               │
                 ▼               ▼
          triage_logs     doctor_schedules`,
    },
  },
  {
    id: 'multi-vendor-food-delivery',
    number: '02',
    featured: false,
    category: 'Full-Stack SaaS',
    categories: ['All', 'Full-Stack SaaS'],
    title: 'Multi-Vendor Food Delivery SPA',
    shortLabel: 'MULTI-TENANT MARKETPLACE • ORDER PIPELINE',
    summary:
      'Multi-tenant marketplace connecting customers, restaurant vendors, and platform administrators with real-time order status pipelines.',
    problem:
      'Multi-restaurant ordering platforms break down when vendor inventory, order state transitions, and customer notifications are coupled into monolithic controllers.',
    solution:
      'Architected a React + Inertia SPA backed by Laravel Sanctum, isolating vendor storefronts and menus while routing order state transitions and customer emails through queued jobs.',
    stack: ['Laravel', 'React.js', 'Inertia.js', 'Laravel Sanctum', 'MySQL', 'Tailwind CSS'],
    github: 'https://github.com/saimkhann1/course-food-delivery',
    live: null,
    liveLabel: 'Source Available',
    mockupType: 'food',
    metrics: [
      { label: 'Tenancy', value: 'Vendor Isolated' },
      { label: 'Auth', value: 'Sanctum + RBAC' },
      { label: 'Notifications', value: 'Async Queues' },
    ],
    caseStudy: {
      overview:
        'A production-style multi-vendor ordering SPA built to handle distinct operational views for diners, restaurant managers, and platform admins without page-reload overhead.',
      architectureHighlights: [
        {
          title: 'Granular RBAC via Laravel Gates & Policies',
          detail:
            'Policy classes ensure vendors can only modify their own menu items, pricing, and incoming order statuses, while platform admins oversee payouts and onboarding.',
        },
        {
          title: 'Queued Email Notifications via Laravel Queues',
          detail:
            'Order confirmation, kitchen acceptance, and dispatch receipts are dispatched to background queues so checkout requests return immediately without SMTP latency.',
        },
        {
          title: 'Vendor Menu & Inventory Isolation',
          detail:
            'Cart validation checks restaurant boundaries and item availability on the server before persisting order line items and price snapshots.',
        },
      ],
      schemaSnippet: `vendors ──< menu_items
   │             │
   └──< orders ──┴──< order_items >── users`,
    },
  },
  {
    id: 'hotel-management-reservation',
    number: '03',
    featured: false,
    category: 'Full-Stack SaaS',
    categories: ['All', 'Full-Stack SaaS'],
    title: 'Hotel Management & Reservation System',
    shortLabel: 'HOSPITALITY ENGINE • AVAILABILITY LEDGER',
    summary:
      'End-to-end hospitality booking platform handling real-time room availability, dynamic seasonal pricing, and automated guest confirmations.',
    problem:
      'Hotel front desks frequently encounter overlapping reservations across check-in/check-out boundaries and inconsistent manual rate calculations during peak seasons.',
    solution:
      'Implemented SQL date-range overlap prevention queries, seasonal rate rule evaluation, and an administrative occupancy dashboard backed by Laravel and MySQL.',
    stack: ['Laravel', 'PHP', 'Blade', 'JavaScript', 'MySQL', 'Bootstrap'],
    github: 'https://github.com/saimkhann1',
    live: null,
    liveLabel: 'Architecture Study',
    mockupType: 'hotel',
    metrics: [
      { label: 'Query Guard', value: 'Date-Range Lock' },
      { label: 'Pricing', value: 'Seasonal Rules' },
      { label: 'Reporting', value: 'Occupancy Ops' },
    ],
    caseStudy: {
      overview:
        'A hospitality booking and property operations tool engineered around accurate room inventory accounting and predictable guest check-in workflows.',
      architectureHighlights: [
        {
          title: 'Date-Range Overlap Prevention in MySQL',
          detail:
            'Room search and reservation creation evaluate strict interval intersection predicates (check_in < requested_out AND check_out > requested_in) wrapped in transactions.',
        },
        {
          title: 'Dynamic Seasonal Pricing & Payment Workflow',
          detail:
            'Nightly rate calculators resolve base room tier rates against date-bound seasonal overrides and persist itemized booking totals at confirmation time.',
        },
        {
          title: 'Administrative Occupancy Reporting',
          detail:
            'Staff views summarize daily arrivals, active stays, room turnaround status, and period revenue totals directly from indexed reservation records.',
        },
      ],
      schemaSnippet: `room_types ──< rooms ──< reservations >── guests
                           │
                           ▼
                    seasonal_rates`,
    },
  },
  {
    id: 'medium-publishing-platform',
    number: '04',
    featured: false,
    category: 'UI/UX & Frontend',
    categories: ['All', 'Full-Stack SaaS', 'UI/UX & Frontend'],
    title: 'Medium-Style Publishing Platform',
    shortLabel: 'EDITORIAL READER • THREADED DISCUSSIONS',
    summary:
      'Distraction-free editorial publishing web app supporting rich-text articles, nested comment threads, and personalized reading feeds.',
    problem:
      'Content platforms often trade reading clarity for heavy UI chrome and suffer from N+1 query bottlenecks when loading deep comment trees.',
    solution:
      'Paired a typography-first Vue.js + Tailwind reading interface with recursive Eloquent comment relationships, reusable feed query scopes, and optimistic client interactions.',
    stack: ['Laravel', 'Inertia.js', 'Vue.js', 'MySQL', 'Tailwind CSS'],
    github: 'https://github.com/saimkhann1/blog',
    live: null,
    liveLabel: 'Source Available',
    mockupType: 'editorial',
    metrics: [
      { label: 'Comments', value: 'Nested Eloquent' },
      { label: 'Feeds', value: 'Query Scopes' },
      { label: 'UX State', value: 'Optimistic UI' },
    ],
    caseStudy: {
      overview:
        'An editorial publishing workspace focused on readable long-form typography, clean author drafting workflows, and responsive discussion threads.',
      architectureHighlights: [
        {
          title: 'Recursive Eloquent Relationships for Threaded Discussions',
          detail:
            'Self-referencing parent_id comment models with eager-loading strategies load nested reply trees cleanly without runaway query counts.',
        },
        {
          title: 'Query Scopes for Personalized Feed Ranking',
          detail:
            'Modular Eloquent scopes filter published articles by followed authors, topic tags, and recency/engagement weights.',
        },
        {
          title: 'Optimistic UI Updates',
          detail:
            'Claps, bookmarks, and inline comment submissions reflect immediately in the Vue state with graceful rollback if a server validation error occurs.',
        },
      ],
      schemaSnippet: `users ──< articles ──< comments (self-ref parent_id)
  │          │
  └──< follows   └──< article_tag >── tags`,
    },
  },
  {
    id: 'enterprise-legal-uiux-systems',
    number: '05',
    featured: false,
    category: 'UI/UX & Frontend',
    categories: ['All', 'UI/UX & Frontend'],
    title: 'Enterprise Portal & Legal Aid UI/UX Systems (Figma Case Studies)',
    shortLabel: 'DESIGN SYSTEMS • INFORMATION ARCHITECTURE',
    summary:
      'UI/UX design systems, wireframes, and interactive prototypes for Yaqoob Group’s internal portals (YG Konnect & YG Portal) and the bilingual "My Rights" legal aid mobile app.',
    problem:
      'Internal enterprise portals suffered from dense, inconsistent multi-step forms, while citizens seeking legal guidance faced complex terminology and unclear navigation.',
    solution:
      'Restructured core user flows in Figma, established reusable component tokens for engineering handoff, and simplified multi-step workflows into scannable, accessible screens.',
    stack: ['Figma', 'Design Systems', 'User Flows', 'Prototyping'],
    github: null,
    live: null,
    liveLabel: 'Figma Case Study',
    mockupType: 'figma',
    metrics: [
      { label: 'Portals', value: 'YG Konnect & Portal' },
      { label: 'Mobile App', value: 'My Rights (Bilingual)' },
      { label: 'Handoff', value: 'Tokenized Specs' },
    ],
    caseStudy: {
      overview:
        'End-to-end product design work spanning internal enterprise operations at Yaqoob Group and citizen-facing legal accessibility in the My Rights mobile experience.',
      architectureHighlights: [
        {
          title: 'Information Architecture & Flow Simplification',
          detail:
            'Audited operational tasks across YG Konnect and YG Portal to consolidate redundant navigation tiers and surface high-frequency actions clearly.',
        },
        {
          title: 'Reducing Multi-Step Form Friction',
          detail:
            'Broke lengthy internal approval and legal-intake workflows into progressive, clearly validated steps with persistent progress context.',
        },
        {
          title: 'Developer-Ready Component Tokens',
          detail:
            'Standardized spacing scales, border radii, typography hierarchy, and interactive state specs (default, hover, focus, error) in Figma for direct translation into code.',
        },
      ],
      schemaSnippet: `Discovery & Flow Audit ──▶ Low-Fi Wireframes
        │
        ▼
Tokenized Component Kit ──▶ Interactive Figma Prototypes`,
    },
  },
];
