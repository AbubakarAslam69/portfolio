// Editable copy for About, Stack and Services.

export const about = {
  paragraphs: [
    "I'm Abubakar, a full-stack developer in Pakistan. I spend most of my time building production Laravel applications: role-based access, Sanctum-secured APIs, and the dashboards and workflows that let a business run on software instead of spreadsheets.",
    "Before that I worked at an agency shipping client websites, which taught me to turn a design into clean, responsive pages quickly and to deal with real deadlines and real feedback.",
    "I'm now taking on freelance projects. If you have a process that's stuck in paper, WhatsApp threads or Excel, I can turn it into a system your team will actually use.",
  ],
  timeline: [
    { when: "Jun 2025 – now", what: "Laravel developer, production systems", where: "BEST" },
    { when: "Aug 2024 – Jan 2025", what: "Frontend web developer", where: "E-Planet Global Pakistan" },
    { when: "Education", what: "BS Software Engineering", where: "UBIT" },
  ],
};

export type StackGroup = { id: string; title: string; blurb: string; nodes: string[] };

export const stack: StackGroup[] = [
  {
    id: "backend",
    title: "Backend",
    blurb: "Where the business logic lives",
    nodes: ["Laravel", "PHP", "Django", "REST APIs", "Sanctum", "Role-based access"],
  },
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Interfaces people enjoy using",
    nodes: ["React", "TypeScript", "Tailwind CSS", "JavaScript", "HTML / CSS", "Bootstrap"],
  },
  {
    id: "data",
    title: "Data",
    blurb: "Structured, fast, reliable",
    nodes: ["MySQL", "PostgreSQL", "Schema design", "Query optimisation"],
  },
  {
    id: "tooling",
    title: "Tooling",
    blurb: "Shipping it properly",
    nodes: ["Git", "GitHub", "Vercel", "Netlify", "Figma"],
  },
];

export const services = [
  {
    code: "S-01",
    title: "Custom web apps",
    text: "Built around how your business actually works, not forced into an off-the-shelf tool.",
  },
  {
    code: "S-02",
    title: "Admin dashboards",
    text: "Clear screens for your team to manage records, users, permissions and reports.",
  },
  {
    code: "S-03",
    title: "Management systems",
    text: "Inventory, appointments, billing, requests and approvals: the workflows that run an organisation.",
  },
  {
    code: "S-04",
    title: "Business websites",
    text: "Fast, responsive, search-friendly sites that make a good first impression and bring in enquiries.",
  },
];
