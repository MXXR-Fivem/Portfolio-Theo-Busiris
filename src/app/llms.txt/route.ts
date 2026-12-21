import { getContent } from "@/content";
import { projects } from "@/content/projects";
import { profile, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** A plain-text summary of the site for language models (llmstxt.org), built from the same content as the pages. */
export function GET() {
    const t = getContent("en");
    const lines = [
        `# ${profile.name}`,
        "",
        `> ${t.hero.short} ${t.hero.titleStart}${t.hero.titleAccent}`,
        "",
        `${t.hero.kicker[0]}, ${t.hero.kicker[1]}. ${t.hero.availability}`,
        "",
        ...t.about.stack.map((group) => `- ${group.label}: ${group.items}`),
        "- Education: Epitech Paris",
        "- Languages of the site: French and English",
        "",
        "## Pages",
        "",
        `- [Home](${siteUrl}/en): ${t.meta.home.description}`,
        `- [Gosper case study](${siteUrl}/en/gosper): ${t.meta.gosper.description}`,
        `- [Vibaura case study](${siteUrl}/en/vibaura): ${t.meta.vibaura.description}`,
        `- [Projects](${siteUrl}/en/work): ${t.meta.work.description}`,
        `- [Version française](${siteUrl}/fr)`,
        "",
        "## Projects",
        "",
        ...projects.map((project) => {
            const text = project.en;
            const year = typeof project.year === "string" ? project.year : project.year.en;
            const link = project.caseStudy ? `${siteUrl}/en${project.caseStudy}` : (project.liveUrl ?? project.githubUrl);
            const title = link ? `[${text.title}](${link})` : text.title;
            return `- ${title} (${year}, ${text.role}): ${text.summary}`;
        }),
        "",
        "## Contact",
        "",
        `- Email: ${profile.email}`,
        `- GitHub: ${profile.github}`,
        `- LinkedIn: ${profile.linkedin}`,
        `- CV (PDF): ${siteUrl}${profile.cv}`,
        "",
    ];
    return new Response(lines.join("\n"), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
