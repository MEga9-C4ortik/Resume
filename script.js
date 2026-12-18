
const projects = [
    {
        title: "Personal Dashboard",
        description:
            "Full-stack daily dashboard that pulls in Google Calendar, the Notion API, GitHub activity and weather, with a habit tracker that keeps its history. I’ve used it every day since June.",
        tags: ["Next.js", "Neon PostgreSQL", "Prisma"],
        links: [{ label: "Source code", href: "https://github.com/MEga9-C4ortik/MegaDashboard" }],
    },
    {
        title: "F1 Dashboard",
        description:
            "Race replay with timeline scrubbing. Track maps are drawn as SVG from driver coordinates, with session-level caching over the OpenF1 and Jolpica APIs.",
        tags: ["SVG", "OpenF1 API", "Jolpica API"],
        links: [
            { label: "Live site", href: "https://mega-f1-dashboard.vercel.app/" },
            { label: "Source code", href: "https://github.com/MEga9-C4ortik/MegaF1Dashboard" },
        ],
    },
    {
        title: "Judo Library",
        description:
            "A library of 100+ judo techniques for SUJ (Sunway University Judo).",
        tags: ["React", "Vite", "Vercel"],
        links: [
            { label: "Live site", href: "https://judo-delta.vercel.app/" },
            { label: "Source code", href: "https://github.com/MEga9-C4ortik/Judo" },
        ],
    },
    {
        title: "Cosmo Game",
        description: "2D pixel top down action shooter game created with Godot Engine",
        tags: ["Game", "Godot", "Web app"],
        links: [
            {label: "Link", href: "https://mega987.itch.io/cosmo"},
            {label: "Source code", href: "https://github.com/MEga9-C4ortik/Cosmo"},
        ],
    },
];

const skills = ["JavaScript", "React.js", "Next.js", "HTML", "CSS", "Python", "Java", "Godot"];

const education = [
    {
        school: "Sunway University",
        program: "BSc (Hons) in Computer Science",
        period: "Sep 2026 – Aug 2029",
        note: "ACE Scholarship",
    },
    {
        school: "Sunway College",
        program: "Foundation in Arts",
        period: "Aug 2025 – Aug 2026",
        note: "CGPA 3.58",
    },
];

// ---------- Helpers ----------

// Build one element with an optional class and text.
// textContent (not innerHTML) keeps text as text.
function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
}

// ---------- Render functions: array in, DOM out ----------

function renderProjects(container) {
    projects.forEach((p) => {
        const card = el("article", "project");
        const tagList = el("ul", "tags");
        p.tags.forEach((t) => tagList.append(el("li", "", t)));
        card.append(el("h3", "", p.title), el("p", "", p.description), tagList);

        if (p.links.length) {
            const links = el("div", "links");
            p.links.forEach((l) => {
                const a = el("a", "", l.label);
                a.href = l.href;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                links.append(a);
            });
            card.append(links);
        }
        container.append(card);
    });
}

function renderSkills(container) {
    skills.forEach((s) => container.append(el("li", "", s)));
}

function renderEducation(container) {
    education.forEach((e) => {
        const entry = el("div", "school");
        entry.append(el("h3", "", e.school), el("p", "", e.program), el("p", "", e.period));
        if (e.note) entry.append(el("p", "", e.note));
        container.append(entry);
    });
}

// ---------- Run ----------

renderProjects(document.getElementById("projects-list"));
renderSkills(document.getElementById("skills-list"));
renderEducation(document.getElementById("education-list"));
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Left for you ----------
// 1. Highlight the nav link of the section currently on screen (look up IntersectionObserver).
// 2. Add a manual dark/light toggle on top of the CSS-only dark mode (data attribute + localStorage).