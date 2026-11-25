import type { Content } from "./index";

export const en: Content = {
    meta: {
        siteName: "Théo Busiris",
        home: {
            title: "Théo Busiris · Fullstack developer, co-founder and CTO of Gosper",
            description:
                "Théo Busiris, fullstack developer in Paris, co-founder and CTO of Gosper, an AI portal for companies. Seeking an internship from April 2027, then work-study.",
        },
        gosper: {
            title: "Gosper, case study · Théo Busiris",
            description:
                "Gosper, an AI portal for companies: the problem, the product, my role as co-founder and CTO, and what blocks a merge.",
        },
        vibaura: {
            title: "Vibaura, case study · Théo Busiris",
            description:
                "Vibaura, a padel ranking: NestJS API, Flutter app, Next.js site and back-office on one OpenAPI contract. Project stopped in 2026, dated case study.",
        },
        work: {
            title: "Projects · Théo Busiris",
            description:
                "Every project by Théo Busiris: Gosper, Smartlinks V2, Vibaura, Kaiju, a FiveM store, and Epitech projects in web, mobile, Rust and data.",
        },
        jobTitle: "Fullstack developer",
        ogRole: "Fullstack developer",
        ogVenture: "Co-founder and CTO · Gosper",
    },
    nav: {
        gosper: "Gosper",
        work: "Projects",
        about: "About",
        contact: "Contact",
        cv: "CV",
        skip: "Skip to content",
        theme: "Switch between light and dark theme",
        langLabel: "Lire en français",
        langShort: "FR",
        main: "Main navigation",
    },
    hero: {
        kicker: ["Fullstack developer", "Paris", "co-founder and CTO of Gosper"],
        titleStart: "I build whole platforms, ",
        titleAccent: "from the Postgres schema to the production server.",
        lead: "Right now: Gosper, an AI portal for companies. Employees keep using AI, the company keeps control of its data.",
        short: "Co-founder and CTO of Gosper, an AI portal for companies.",
        availability:
            "Available for an internship from April to September 2027, then for a one-year work-study contract (alternance) starting in September 2027.",
        availabilityShort: "Internship from April 2027, then work-study",
        ctaCase: "Read the Gosper case study",
        ctaCv: "CV (PDF)",
        caption: ["Gosper glider gun, 1970.", "Click to launch a glider."],
        pause: ["Pause", "Pause the animation"],
        play: ["Resume", "Resume the animation"],
    },
    gosper: {
        rail: ["Co-founder, CTO", "Since December 2025"],
        title: "Teams keep AI. The company keeps control of its data.",
        intro: "Employees already use generative AI on personal accounts, outside any oversight. Gosper gives them a single portal to the market's models, replaces sensitive data before it is sent, and hands budgets, access and traceability back to the company. We are four co-founders. I own the technical side: architecture, code, security, deployment.",
        role: [
            {
                tag: "backend",
                title: "Architecture and backend",
                text: "I decide how things are built: the data model, the API and the rules that protect each company's data.",
            },
            {
                tag: "clients",
                title: "Portal, terminal, mobile",
                text: "The web portal, the command-line tool and the mobile app all sit on the same API.",
            },
            {
                tag: "production",
                title: "Security and production",
                text: "Servers, deployments and security are my responsibility: what ships has to hold in production.",
            },
        ],
        stack: ["TypeScript", "NestJS", "PostgreSQL", "Next.js", "Flutter", "Docker"],
        more: "Read the full case study",
    },
    trace: {
        bar: "one message, end to end",
        note: "fictional data",
        tabsLabel: "Scenario",
        skipped: "not executed",
        request: "claire.l · Legal team · fictional organisation",
        scenarios: [
            {
                id: "ok",
                label: "Message accepted",
                lines: [
                    { step: "message", text: "question asked in the portal", end: "" },
                    { step: "budget", text: "Legal: €41.20 of €150", end: "ok" },
                    { step: "filter", marks: ["1 email", "1 SSN"], text: "replaced by tokens", end: "" },
                    { step: "model", text: "the one picked in the conversation", end: "" },
                    { step: "answer", text: "returned to the employee", end: "" },
                    { step: "log", text: "who, when, which model, what cost", end: "" },
                ],
            },
            {
                id: "quota",
                label: "Budget exhausted",
                lines: [
                    { step: "message", text: "question asked in the portal", end: "" },
                    { step: "budget", text: "Legal: €150 of €150", end: "refused", stop: true },
                    { step: "filter", text: "", end: "" },
                    { step: "model", text: "nothing is sent to the provider", end: "" },
                    { step: "answer", text: "", end: "" },
                    { step: "log", text: "refusal recorded", end: "" },
                ],
            },
        ],
    },
    work: {
        rail: ["Other work", "2021 to 2026"],
        title: "Before and alongside.",
        all: "All projects",
        items: [
            {
                year: "2026",
                title: "Smartlinks V2, Base for Music",
                text: "Three-month internship. A whole feature written on my own from an empty repo: front, back and data.",
                stack: "next · nest · kysely",
                href: "/work#smartlinks-v2",
            },
            {
                year: "2026",
                title: "Vibaura",
                text: "Co-founder and CTO. A padel ranking: Flutter app, Next.js site, NestJS API, one OpenAPI contract. Project stopped.",
                stack: "flutter · nest · prisma",
                href: "/vibaura",
            },
            {
                year: "since 2021",
                title: "FiveM script store",
                text: "Selling, shipping and maintaining code for real buyers, with the support that comes with it.",
                stack: "lua · typescript",
                href: "/work#fivem-store",
            },
        ],
        fivemStats: "{customers} customers, {sales} sales.",
    },
    index: {
        year: "Year",
        project: "Project",
        role: "Role",
        stack: "Stack",
    },
    about: {
        rail: ["About", "Epitech Paris"],
        title: "I learn by shipping.",
        paragraphs: [
            "Same reflex since the start: learn fast, ship something concrete, fix the weak parts, repeat.",
            "Epitech Paris on one side, a company on the other. At Gosper I decide how things are built, from the data model to the server running in production.",
            "What I look for: a clear problem, an interface that stays clean under complexity, a backend that holds when usage arrives.",
        ],
        aside: "Away from code: padel, in competition, and cats.",
        photoAlt: "Portrait of Théo Busiris",
        interview: "Watch the video interview",
        interviewLabel: "Video interview of Théo Busiris",
        interviewClose: "Close the video",
        stackTitle: "What I use",
        stack: [
            { label: "Backend", items: "NestJS, Node.js, Rust, REST, OpenAPI" },
            { label: "Data", items: "PostgreSQL, Prisma, Kysely, Redis" },
            { label: "Web", items: "Next.js, React, TypeScript, Tailwind CSS" },
            { label: "Mobile", items: "Flutter, React Native" },
            { label: "Delivery", items: "Docker, CI/CD, Turborepo, Playwright, dedicated servers" },
            { label: "Also", items: "C, Lua, Python for data analysis" },
        ],
    },
    contact: {
        rail: ["Contact"],
        title: "An internship, a work-study contract or a project:",
        description: "The form lands straight in my inbox.",
        firstName: "First name",
        lastName: "Last name",
        email: "Email",
        message: "Message",
        send: "Send message",
        sending: "Sending…",
        success: "Message sent. I reply quickly.",
        error: "Sending failed. Please email me directly.",
        privacy: "Replies are handled through Formspree.",
    },
    footer: {
        rights: "Théo Busiris · Paris",
    },
    caseStudy: {
        back: "Home",
        kicker: "Case study",
        title: "Gosper",
        lead: "An AI portal for companies: a single way in to the market's models, where the company keeps control of cost, access and its data.",
        facts: [
            { label: "Role", value: "Co-founder, CTO" },
            { label: "Period", value: "Since December 2025" },
            { label: "Team", value: "Four co-founders" },
            { label: "Hosting", value: "Servers in France" },
        ],
        site: "gosper.fr",
        figureAlt: "Gosper preview: usage dashboard, chat and log",
        figureCaption: "Console, chat and log. Fictional data.",
        sections: {
            problem: {
                rail: "The problem",
                title: "AI is already inside the company, on personal accounts.",
                paragraphs: [
                    "Employees use generative AI every day, often outside any oversight: no view of what leaves, to which model, or at what cost. Banning it does not work.",
                    "Gosper provides a single portal, supplied by the company. Three promises hold the product together: filter what leaves, trace usage, alert quickly on abnormal use.",
                ],
            },
            product: {
                rail: "The product",
                title: "What happens to a message.",
                paragraphs: [
                    "Before it reaches a model, every message goes through Gosper. The team's budget is checked, sensitive data is replaced by tokens, usage is written to the log. The example below is fictional.",
                    "The same service is available in the web portal, in the terminal and on mobile. Claude Code and Codex go through Gosper too, unmodified.",
                ],
            },
            role: {
                rail: "My role",
                title: "From the data model to the server in production.",
            },
            quality: {
                rail: "Quality",
                title: "What blocks a merge.",
                items: [
                    "Build, type checking, lint and tests have to be green.",
                    "Integration tests run against a real database, not a mock.",
                    "End-to-end journeys replay the product in a real browser.",
                    "Another co-founder reviews every change before it is merged.",
                ],
            },
        },
        stackTitle: "Stack",
        next: "See the other projects",
    },
    vibaura: {
        title: "Vibaura",
        lead: "A padel ranking people can trust: every match result is validated before it counts.",
        facts: [
            { label: "Role", value: "Co-founder, CTO" },
            { label: "Period", value: "2026" },
            { label: "Status", value: "Project stopped" },
            { label: "Scope", value: "API, mobile, site, back-office" },
        ],
        figureAlt: "Vibaura preview",
        figureCaption: "Vibaura, 2026.",
        sections: {
            problem: {
                rail: "The problem",
                title: "Padel has no trusted ranking.",
                paragraphs: [
                    "Scores live in group chats and no level is comparable.",
                    "Vibaura offered an Elo-style ranking fed by validated match results, with a social feed and embeddable ranking widgets.",
                ],
            },
            built: {
                rail: "What I built",
                title: "Four applications, one contract.",
                paragraphs: [
                    "A NestJS API, a Flutter app, a Next.js site and back-office. The API describes its routes once, in an OpenAPI contract: the web and mobile clients are generated from it and stay typed end to end.",
                ],
                items: [
                    "Elo-style ranking.",
                    "Strict validation of match results.",
                    "Social feed.",
                    "Ranking widgets that embed on another site.",
                ],
            },
            kept: {
                rail: "What I keep",
                title: "The project is stopped, the method stays.",
                paragraphs: [
                    "I keep an architecture designed end to end and principles I still apply: one contract, one monorepo, generated clients.",
                ],
            },
        },
        next: "Read the Gosper case study",
    },
    workPage: {
        back: "Home",
        kicker: "Projects",
        title: "Everything I have shipped, most recent first.",
        lead: "Companies, an internship, personal projects and Epitech projects.",
        problem: "Problem",
        outcome: "Outcome",
        live: "See it live",
        github: "Code",
        caseStudy: "Read the case study",
        stopped: "Project stopped",
    },
};
