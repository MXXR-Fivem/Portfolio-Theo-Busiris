import type { Locale } from "@/lib/site";

type ProjectText = {
    title: string;
    role: string;
    summary: string;
    problem: string;
    outcome: string;
};

export type Project = {
    slug: string;
    year: string | Record<Locale, string>;
    image?: string;
    stack: string[];
    liveUrl?: string;
    githubUrl?: string;
    /** Internal page that replaces the external link, relative to the locale root. */
    caseStudy?: string;
    stopped?: boolean;
    fr: ProjectText;
    en: ProjectText;
};

/** In the order Theo wants them shown. Gosper leads /work; the home index skips it, it has its own section. */
export const projects: Project[] = [
    {
        slug: "gosper",
        year: { fr: "2025 →", en: "2025 →" },
        image: "/gosper.png",
        stack: ["TypeScript", "NestJS", "PostgreSQL", "Next.js", "Flutter", "Docker"],
        liveUrl: "https://gosper.fr",
        caseStudy: "/gosper",
        fr: {
            title: "Gosper",
            role: "Cofondateur et CTO",
            summary:
                "Tous les modèles derrière un compte unique : les collaborateurs accèdent à un chat privé vers OpenAI, Anthropic, Google et Mistral, tandis que l'entreprise garde budgets, accès et traçabilité. Claude Code et Codex s'y branchent sans modification.",
            problem:
                "Les collaborateurs utilisent déjà l'IA générative sur des comptes personnels, hors de tout contrôle. L'interdire ne fonctionne pas.",
            outcome:
                "Un produit utilisable depuis le portail web, le terminal et le mobile. J'en porte la technique : architecture, code, sécurité, déploiement.",
        },
        en: {
            title: "Gosper",
            role: "Co-founder and CTO",
            summary:
                "Every model behind one login: employees get a private chat to OpenAI, Anthropic, Google and Mistral, while the company keeps budgets, access and traceability. Claude Code and Codex plug in unmodified.",
            problem:
                "Employees already use generative AI on personal accounts, outside any oversight. Banning it does not work.",
            outcome:
                "A product available from the web portal, the terminal and mobile. I own the technical side: architecture, code, security, deployment.",
        },
    },
    {
        slug: "vibaura",
        year: "2026",
        image: "/vibaura.png",
        stack: ["NestJS", "PostgreSQL", "Prisma", "Flutter", "Next.js", "OpenAPI", "Docker", "CI/CD"],
        caseStudy: "/vibaura",
        stopped: true,
        fr: {
            title: "Vibaura",
            role: "Cofondateur et CTO",
            summary:
                "Plateforme de padel : classement de type Elo, validation stricte des résultats de match, fil d'actualité et widgets de classement intégrables. Application Flutter, site et back-office Next.js, API NestJS, tous typés depuis un seul contrat OpenAPI.",
            problem:
                "Le padel n'a aucun classement de confiance. Les scores se perdent dans des groupes de discussion et aucun niveau n'est comparable.",
            outcome:
                "Le projet est arrêté. J'en garde une architecture conçue de bout en bout et des principes que j'applique toujours : un contrat unique, un monorepo, des clients générés.",
        },
        en: {
            title: "Vibaura",
            role: "Co-founder and CTO",
            summary:
                "A padel platform: an Elo-style ranking, strictly validated match results, a social feed and embeddable ranking widgets. Flutter app, Next.js site and back-office, NestJS API, all typed from one OpenAPI contract.",
            problem:
                "Padel has no trusted ranking. Scores live in group chats and no level is comparable.",
            outcome:
                "The project is stopped. I keep an architecture designed end to end and principles I still apply: one contract, one monorepo, generated clients.",
        },
    },
    {
        slug: "smartlinks-v2",
        year: "2026",
        image: "/smartlinks-v2.jpg",
        stack: ["Next.js", "React", "Mantine", "NestJS", "Kysely", "PostgreSQL", "Turborepo"],
        fr: {
            title: "Smartlinks V2, Base for Music",
            role: "Stage de trois mois",
            summary:
                "La V2 des smartlinks de Base for Music, écrite seul depuis un dépôt vide : une page publique par sortie où l'auditeur choisit Spotify, Deezer, Apple Music ou YouTube, ajoute le titre à sa playlist ou l'ouvre sur la plateforme.",
            problem:
                "Un morceau sort sur toutes les plateformes de streaming à la fois. Les auditeurs ont besoin d'un lien unique qui mène à leur service habituel.",
            outcome:
                "Une fonctionnalité tenue de bout en bout, front, back et données, dans le monorepo Turborepo de l'entreprise.",
        },
        en: {
            title: "Smartlinks V2, Base for Music",
            role: "Three-month internship",
            summary:
                "The V2 of Base for Music's smartlinks, written on my own from an empty repo: one public page per release where a listener picks Spotify, Deezer, Apple Music or YouTube, adds the track to their playlist or opens it on the platform.",
            problem:
                "A release lives on every streaming platform at once. Fans need a single link that takes them to their own service.",
            outcome:
                "One feature owned end to end, front, back and data, inside the company's Turborepo monorepo.",
        },
    },
    {
        slug: "campaign-platform",
        year: "2026",
        stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "WebSocket", "Leaflet", "Docker", "Traefik", "GitLab CI"],
        fr: {
            title: "Plateforme de mobilisation, présidentielle 2027",
            role: "Freelance, équipe de cinq développeurs",
            summary:
                "L'application de mobilisation d'un mouvement politique pour la présidentielle 2027 : formations avec quiz et examens, actions terrain sur une carte de France, votes sur le programme, webinaires, niveaux, badges et mentorat, notifications en temps réel.",
            problem:
                "Un mouvement politique doit former, mobiliser et consulter ses militants dans toute la France, sur un seul outil qui tient les pics de la campagne.",
            outcome:
                "Front, back, infra et CI/CD. J'ai mis en place le déploiement continu, serveur par serveur avec retour arrière, la diffusion des gains d'XP en temps réel, le vote en deux phases et le référencement du site public.",
        },
        en: {
            title: "Campaign platform, 2027 presidential election",
            role: "Freelance, team of five developers",
            summary:
                "The mobilisation app of a political movement for the 2027 French presidential election: training with quizzes and exams, field actions on a map of France, votes on the manifesto, webinars, levels, badges and mentoring, real-time notifications.",
            problem:
                "A political movement has to train, mobilise and consult its activists across France, on one tool that holds up when the campaign peaks.",
            outcome:
                "Front end, back end, infra and CI/CD. I set up continuous deployment, server by server with rollback, real-time XP updates, two-phase voting and search optimisation for the public site.",
        },
    },
    {
        slug: "fivem-store",
        year: { fr: "2021 →", en: "2021 →" },
        image: "/mxxrshop.png",
        stack: ["Lua", "TypeScript", "SQL", "Tebex", "Discord"],
        liveUrl: "https://mxxr.tebex.io",
        fr: {
            title: "Boutique de scripts FiveM",
            role: "Fondateur, freelance",
            summary:
                "Une boutique Tebex où je conçois, vends et maintiens les scripts que font tourner des serveurs FiveM, avec un support direct sur Discord.",
            problem:
                "Les propriétaires de serveurs ont besoin de scripts fiables, de mises à jour et d'un support, pas d'un téléchargement sans suivi.",
            outcome: "Une vraie activité : livraison, support client et maintenance dans la durée.",
        },
        en: {
            title: "FiveM script store",
            role: "Founder, freelance",
            summary:
                "A Tebex store where I build, sell and maintain the scripts FiveM servers run, with direct support on Discord.",
            problem: "Server owners need reliable scripts, updates and support, not a one-shot download.",
            outcome: "A real business: delivery, customer support and long-term maintenance.",
        },
    },
    {
        slug: "padel-hub",
        year: "2026",
        image: "/padel_hub.png",
        stack: ["React Native", "Expo", "Docker"],
        githubUrl: "https://github.com/MXXR-Fivem/Padel-hub",
        fr: {
            title: "Padel Hub",
            role: "Projet personnel",
            summary:
                "Publications, messagerie directe, groupes, recherche d'entraîneurs et organisation de matchs dans une seule application mobile.",
            problem: "Les joueurs jonglent entre plusieurs outils pour trouver un terrain, organiser une partie et rester en contact.",
            outcome: "Une expérience mobile pensée pour un seul sport et son public.",
        },
        en: {
            title: "Padel Hub",
            role: "Personal project",
            summary: "Posts, direct messages, groups, coach discovery and match organisation, in one padel-only mobile app.",
            problem: "Players juggle several tools to find courts, organise sessions and stay in touch.",
            outcome: "A mobile experience built for one sport and one audience.",
        },
    },
    {
        slug: "starz",
        year: "2026",
        image: "/Starz.jpg",
        stack: ["React", "Express", "FastAPI", "MySQL", "Docker", "Nginx", "CI/CD"],
        liveUrl: "https://starz.work",
        githubUrl: "https://github.com/MXXR-Fivem/starz.work",
        fr: {
            title: "Starz.work",
            role: "Projet Epitech",
            summary:
                "Agrégateur d'offres d'emploi et de stage avec espaces candidat, recruteur et admin, tableaux de bord et centralisation des offres.",
            problem:
                "Les étudiants cherchent sur des plateformes dispersées, sans lecture claire de la pertinence, du salaire ou des compétences demandées.",
            outcome: "Une plateforme complète avec CI/CD et un score de compatibilité entre CV et offre calculé par IA.",
        },
        en: {
            title: "Starz.work",
            role: "Epitech project",
            summary:
                "A job and internship aggregator with candidate, recruiter and admin spaces, dashboards and offer aggregation.",
            problem:
                "Students search across scattered platforms with no read on relevance, salary or required skills.",
            outcome: "An end-to-end platform with CI/CD and an AI CV-to-offer compatibility score.",
        },
    },
    {
        slug: "eco-go",
        year: "2026",
        image: "/ecogo.png",
        stack: ["React Native", "Expo", "Docker", "Open data"],
        githubUrl: "https://github.com/MXXR-Fivem/Hackathon-Data-Climate-TheShifters-Epitech",
        fr: {
            title: "Eco-Go",
            role: "Hackathon",
            summary: "Projet de hackathon qui compare les actions environnementales des communes françaises.",
            problem: "Les jeux de données ouverts sur l'environnement sont trop denses pour qui veut juste comparer.",
            outcome: "Un prototype qui transforme des données publiques brutes en indicateurs lisibles.",
        },
        en: {
            title: "Eco-Go",
            role: "Hackathon",
            summary: "Hackathon project comparing environmental action across French municipalities.",
            problem: "Open environmental datasets are too dense for citizens who just want a comparison.",
            outcome: "A data prototype that turns public records into something people can read.",
        },
    },
    {
        slug: "kaiju",
        year: "2026",
        image: "/kaiju.png",
        stack: ["Rust", "Actix Web", "SQLx", "SQLite", "Angular", "Leaflet", "WebSocket", "Docker"],
        liveUrl: "https://kaiju.busiristheo.com",
        githubUrl: "https://github.com/MXXR-Fivem/Kaiju",
        fr: {
            title: "Kaiju, gestion de crise",
            role: "Projet personnel",
            summary:
                "Plateforme de gestion de crise pour une ville fictive : réservation de ressources, transferts entre quartiers selon des règles strictes, routes maritimes, niveaux d'alerte et notifications WebSocket en temps réel.",
            problem:
                "L'allocation des ressources de secours ne peut pas faire confiance au client : seuils de rétention, adjacence, transits et permissions doivent être validés côté serveur.",
            outcome:
                "Un backend Rust avec Actix Web, SQLite et SQLx, un code HTTP explicite pour chaque règle métier violée, un hub d'événements WebSocket, des tests de bout en bout Playwright et un déploiement en ligne.",
        },
        en: {
            title: "Kaiju, crisis manager",
            role: "Personal project",
            summary:
                "A crisis management platform for a fictional city: resource reservations, transfers between districts under strict rules, maritime routes, escalation levels and live WebSocket alerts.",
            problem:
                "Emergency resource allocation cannot trust the client: retention thresholds, adjacency, transits and permissions have to be enforced server-side.",
            outcome:
                "A Rust backend with Actix Web, SQLite and SQLx, an explicit HTTP code for every business rule broken, a WebSocket event hub, Playwright end-to-end tests and a live deployment.",
        },
    },
    {
        slug: "nlp-books",
        year: "2026",
        image: "/alice.png",
        stack: ["Python", "NLP", "CLI"],
        liveUrl: "https://nlp-book-classification-epitech.streamlit.app/",
        githubUrl: "https://github.com/MXXR-Fivem/NLP-Book-classification",
        fr: {
            title: "Classification de livres par NLP",
            role: "Projet Epitech",
            summary: "Pipeline de traitement du langage en ligne de commande qui classe les ouvrages du Projet Gutenberg.",
            problem: "Trier de grandes collections de livres à la main est lent et irrégulier.",
            outcome: "Des bases solides sur les pipelines NLP et l'outillage de texte, sur un vrai corpus.",
        },
        en: {
            title: "NLP book classification",
            role: "Epitech project",
            summary: "A command-line NLP pipeline classifying Project Gutenberg books.",
            problem: "Sorting large book collections by hand is slow and inconsistent.",
            outcome: "Solid foundations in NLP pipelines and text tooling on a real dataset.",
        },
    },
    {
        slug: "nextbuy",
        year: "2026",
        image: "/nextbuy.png",
        stack: ["Python", "Machine learning", "Streamlit"],
        liveUrl: "https://shop-business-analyses-epitech.streamlit.app/",
        githubUrl: "https://github.com/MXXR-Fivem/Shop-business-analyses",
        fr: {
            title: "NextBuy",
            role: "Projet Epitech",
            summary: "Analyse et machine learning sur des données de vente, des lignes brutes aux priorités concrètes.",
            problem: "Des données commerciales n'aident une décision qu'une fois devenues lisibles.",
            outcome: "Relier l'analyse à des choix de produit, pas faire des modèles pour eux-mêmes.",
        },
        en: {
            title: "NextBuy",
            role: "Epitech project",
            summary: "Analysis and ML on retail data, from raw rows to concrete priorities.",
            problem: "Commercial data does not help a decision until it becomes readable insight.",
            outcome: "Practised tying analysis to product calls, not models for their own sake.",
        },
    },
    {
        slug: "tardis",
        year: "2026",
        image: "/tardis.png",
        stack: ["Python", "Machine learning", "Streamlit"],
        liveUrl: "https://sncf-train-delay-epitech.streamlit.app/",
        githubUrl: "https://github.com/MXXR-Fivem/SNCF-train-delay-prediction",
        fr: {
            title: "Tardis",
            role: "Projet Epitech",
            summary: "Analyse exploratoire et modélisation des retards de trains SNCF, restituées dans une interface lisible.",
            problem: "Les données de retard sont bruitées et ne disent rien sans modèle ni visuels clairs.",
            outcome: "Un flux de travail ML plus net, et des notebooks devenus une application qu'on peut ouvrir.",
        },
        en: {
            title: "Tardis",
            role: "Epitech project",
            summary: "Exploratory analysis and modelling of SNCF train delays, surfaced through a readable interface.",
            problem: "Delay data is noisy and says nothing without modelling and clear visuals.",
            outcome: "A sharper ML workflow, and notebooks turned into something users can open.",
        },
    },
    {
        slug: "inspir",
        year: "2025",
        image: "/inspir.png",
        stack: ["Next.js", "Express", "MySQL", "Docker"],
        liveUrl: "https://inspir.busiristheo.com/",
        githubUrl: "https://github.com/MXXR-Fivem/Inspir-Social-to-do-list-website",
        fr: {
            title: "Inspir, to-do sociale",
            role: "Projet Epitech",
            summary: "Application de tâches sociale livrée en trois semaines : stack web complète, backend dédié, déploiement conteneurisé.",
            problem: "Livrer vite demande de tenir le périmètre et la cohérence technique en même temps.",
            outcome: "Le moment où frontend, API, base de données et déploiement ont formé un seul système.",
        },
        en: {
            title: "Inspir, social to-do app",
            role: "Epitech project",
            summary: "A social to-do app shipped in three weeks: full web stack, dedicated backend, containerised deployment.",
            problem: "Shipping fast means holding scope and technical consistency at the same time.",
            outcome: "The milestone where frontend, API, database and deployment first read as one system.",
        },
    },
];
