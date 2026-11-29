import Link from 'next/link';
import {getPostsMetaData} from './lib/mdx-data';

type Role = {
    title: string;
    dates: string;
    points: React.ReactNode[];
};

type Experience = {
    company: string;
    href?: string;
    role: string;
    dates: string;
    location: string;
    roles?: Role[];
    points?: React.ReactNode[];
    open?: boolean;
};

const ext = (href: string, label: string) => (
    <a href={href} target="_blank" rel="noopener noreferrer"
       className="underline decoration-neutral-300 underline-offset-2 hover:decoration-neutral-600 dark:decoration-neutral-600 dark:hover:decoration-neutral-300">
        {label}
    </a>
);

const experiences: Experience[] = [
    {
        company: 'Heidi Health',
        role: 'Engineering Manager',
        dates: '2024 — Present',
        location: 'Melbourne',
        open: true,
        roles: [
            {
                title: 'Engineering Manager, Enterprise Programs',
                dates: 'Aug 2026 — Present',
                points: [
                    'Leading engineering for the enterprise readiness and compliance work that lets Heidi deploy into large health systems.',
                    'Leading engineering for medical device certification and enterprise readiness.',
                    "Migrating Heidi's feature flags to LaunchDarkly so each customer gets a controlled, staged rollout.",
                    'Architected CI/CD pipeline changes for compliant and auditable releases, and defined QA strategy and quality best practices.',
                ],
            },
            {
                title: 'Engineering Manager, Integrations',
                dates: 'Jan 2025 — Aug 2026',
                points: [
                    "Led the team that embedded Heidi's AI scribe natively in EHR systems worldwide, making integrations Heidi's main route to clinicians.",
                    'Delivered native API / FHIR integrations with Epic, Cerner, Athena, eClinicalWorks, Veradigm, EMIS, Magentus and Accuro.',
                    "Partnered directly with EHR vendors' engineering teams and enterprise health customers through scoping, pilots, go-live and rollout.",
                    "Owned the architecture of Heidi's core integration framework, cutting the time to launch a new EMR from 6 months to a few weeks.",
                    'Built and led a team of 15 engineers across integrations and interoperability in 3 time zones.',
                ],
            },
            {
                title: 'Senior Front End Engineer, Integrations',
                dates: 'Jul 2024 — Jan 2025',
                points: [
                    'Built the Heidi Scribe Widget and Open API, the embeddable product that lets any EMR add Heidi, adopted by over 50 partners worldwide.',
                    "Contributed to the frontend architecture of Heidi's core scribe app (React, Next.js, Tailwind).",
                ],
            },
        ],
    },
    {
        company: 'Uuvipak',
        role: 'Co-Founder & COO',
        dates: '2021 — 2023',
        location: 'Brisbane',
        points: [
            'Co-founded Uuvipak to eradicate single use plastic packaging by upcycling clean organic food manufacturing byproducts.',
            <>Selected for the {ext('https://www.techstars.com/newsroom/announcing-12-startups-in-the-techstars-farm-to-fork-class-of-2023', 'Techstars Farm to Fork accelerator')}, won the {ext('https://www.nespresso.com/au/en/startcup-challenge', 'Nespresso StartCup challenge')} and was nominated in The Australian's Top Innovators of 2023.</>,
        ],
    },
    {
        company: 'Clarivate',
        role: 'Senior UX Developer',
        dates: '2019 — 2021',
        location: 'Brisbane & Pittsburgh',
        points: [
            "Led one of Clarivate's UX and Front End teams, working on IP protection and examination platforms.",
            <>Designed and built the {ext('https://eliss.wineaustralia.com', 'Wine Australia Export Label Search System')} and IP Australia's internal examination tools for patents and trade marks.</>,
        ],
    },
    {
        company: 'TrademarkVision',
        href: 'https://trademark.vision',
        role: 'Senior Front End & UX Developer',
        dates: '2015 — 2019',
        location: 'Brisbane & Pittsburgh',
        points: [
            "Led the Front End and UX team building TrademarkVision's AI powered visual search engine for trademarks.",
            <>Designed and built IP Australia's {ext('https://search.ipaustralia.gov.au/designs', 'Trade Mark and Design Search')}, {ext('https://tmgns.search.ipaustralia.gov.au', 'Goods and Services Classification')} and Trade Mark Assist.</>,
        ],
    },
    {
        company: 'University of Queensland',
        role: 'Front End Developer',
        dates: '2015 — 2016',
        location: 'Brisbane',
        points: [
            'Built an internal tool, with the schools of ITEE and Engineering, that helped students discover study paths aligned with university requirements.',
        ],
    },
    {
        company: 'Freelance',
        role: 'Developer & Designer',
        dates: '2008 — 2015',
        location: 'Italy, UK, China, Australia',
        points: [
            'Websites and digital products for small businesses, a museum showcase for a local gallery, and IT support for local schools.',
        ],
    },
];

const projects = [
    {
        name: 'Sugo',
        href: 'https://sugoflights.app',
        description: 'Personal flight diary and live flight tracking. Flutter, Kotlin, Postgres.',
    },
    {
        name: 'Libro',
        href: 'https://readwithlibro.app',
        description: 'Neighbourhood book sharing. Flutter, Kotlin, Postgres.',
    },
    {
        name: 'Gomoku Studio',
        href: 'https://gomoku.studio',
        description: "Independent studio taking on select client work: EMBL-EBI's BioModels, Perth Children's Hospital and Lewi Software.",
    },
];

const links = [
    {label: 'LinkedIn', href: 'https://linkedin.com/in/andreaepifani'},
    {label: 'GitHub', href: 'https://github.com/andyepx'},
    {label: 'Resume', href: 'https://drive.usercontent.google.com/u/0/uc?id=1bIT0ws1lrlzgH29ZV6uFYpe8PI0kaMn8&export=download'},
    {label: 'Instagram', href: 'https://instagram.com/andyepx'},
];

function SectionTitle({children}: { children: React.ReactNode }) {
    return (
        <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-wider mb-6">
            {children}
        </h2>
    );
}

function Points({points}: { points: React.ReactNode[] }) {
    return (
        <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 list-disc pl-4 marker:text-neutral-300 dark:marker:text-neutral-600">
            {points.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
    );
}

function ExperienceRow({e}: { e: Experience }) {
    return (
        <details open={e.open} className="group">
            <summary className="flex items-start cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-4">
                        <p className="font-medium text-neutral-900 dark:text-neutral-100">
                            {e.company}
                            <span
                                className="ml-2 inline-block text-neutral-400 transition-transform group-open:rotate-90">›</span>
                        </p>
                        <p className="text-sm text-neutral-500 whitespace-nowrap">{e.dates}</p>
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {e.role} · {e.location}
                    </p>
                </div>
            </summary>
            <div className="mt-3 pl-4 border-l border-neutral-100 dark:border-neutral-800">
                {e.href && (
                    <p className="text-sm mb-3">{ext(e.href, e.href.replace('https://', ''))}</p>
                )}
                {e.roles?.map((r) => (
                    <div key={r.title} className="mb-5 last:mb-0">
                        <div className="flex items-baseline justify-between gap-4">
                            <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{r.title}</p>
                            <p className="text-xs text-neutral-500 whitespace-nowrap">{r.dates}</p>
                        </div>
                        <Points points={r.points}/>
                    </div>
                ))}
                {e.points && <Points points={e.points}/>}
            </div>
        </details>
    );
}

export default function Page() {
    const caseStudies = getPostsMetaData('case-studies')
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <section>
            <header className="mb-16">
                <h1 className="text-4xl font-bold tracking-tight">Andy Epifani</h1>
                <p className="mt-6 leading-relaxed text-neutral-700 dark:text-neutral-300">
                    Engineering Manager at {ext('https://heidihealth.com', 'Heidi Health')}, leading the teams that
                    take Heidi's AI scribe into large health systems, from EHR integrations to enterprise rollouts and
                    compliance. Previously co-founded Uuvipak, a Techstars-backed startup.
                </p>
                <nav className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
                    {links.map((l) => (
                        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                           className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
                            {l.label}
                        </a>
                    ))}
                </nav>
            </header>

            <div className="mb-20">
                <SectionTitle>Experience</SectionTitle>
                <div className="space-y-6">
                    {experiences.map((e) => <ExperienceRow key={e.company} e={e}/>)}
                </div>
            </div>

            <div className="mb-20">
                <SectionTitle>Projects</SectionTitle>
                <div className="space-y-6">
                    {projects.map((p) => (
                        <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer"
                           className="group flex items-start">
                            <div className="flex-1 min-w-0">
                                <p className="font-medium text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-2">
                                    {p.name}
                                </p>
                                <p className="text-sm text-neutral-600 dark:text-neutral-400">{p.description}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            <div className="mb-8">
                <SectionTitle>Case studies</SectionTitle>
                <div className="space-y-3">
                    {caseStudies.map((post) => (
                        <Link key={post.id} href={`/case-studies/${post.id}`}
                              className="group flex items-baseline justify-between gap-4">
                            <span className="text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-2">
                                {post.title}
                            </span>
                            <span className="text-sm text-neutral-500">{new Date(post.date).getFullYear()}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
