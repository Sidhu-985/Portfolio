/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES IN THIS FILE.
 *  Anything marked  TODO  is a placeholder — replace it with your own.
 *  Search the project for "TODO" to find every spot.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Sidharth Sunil",
  initials: "SS", // shown in the avatar badge (or add public/me.jpg and set photo below)
  photo: "/me.jpg" as string | null, // set to null to show the initials badge instead
  role: "Full-stack developer", // TODO
  // Small label above the headline
  eyebrow: "Computer science · Full-stack · Applied AI",
  // Big hero headline; the accent part is drawn in the green gradient
  headlineLead: "I turn real-world problems into",
  headlineAccent: "working software.",
  // The hero cycles through these words: "Lately I've been building ___"
  flipWords: ["web apps", "AI tools", "mobile apps", "things people use"],
  tagline:
    "Computer science student who ships real products: from canteen ordering to voice-first farm bookings.", // TODO
  location: "Kerala, India", // TODO
  college: "B.Tech CSE '27", // TODO: e.g. "XYZ College · CSE '27"
  // Mono labels on the photo card
  photoTags: ["Stack: Next.js / FastAPI", "Now: final-year B.Tech"], // TODO
  resumeUrl: "", // TODO: e.g. "/resume.pdf" (put the file in /public). Leave empty to hide the button.
};

export const about = {
  // TODO: 2–4 sentences about you. Animated word by word in the About section.
  intro:
    "I like turning messy, real-world problems into simple apps that work on a cheap phone with a patchy connection.",
  paragraphs: [
    // TODO
    "I'm a final-year engineering student. Most of what I build is full-stack: a Next.js or Flutter front end, a Postgres or SQLite back end, and lately a sprinkle of local AI.",
    "Outside coursework I enter hackathons, and I try to finish the projects afterwards instead of leaving them as demos.",
  ],
};

// Short statement shown in its own strip under the hero.
export const quote = {
  text: "I'd rather ship a small app people actually use than a big demo nobody opens twice.", // TODO: in your words
  by: "Sidharth Sunil",
};

// Key numbers. Each one comes from a project README; keep them truthful.
export const stats: { value: string; label: string; note: string }[] = [
  { value: "5", label: "Projects built", note: "From hackathon prototypes to finished, deployed apps" },
  { value: "2", label: "Live in production", note: "Coconut on Vercel, VayalLink on Google Cloud Run" },
  { value: "85%", label: "Answer accuracy", note: "Local RAG on its labelled eval set, with Hit@3 = 1.00" },
  { value: "0", label: "Double bookings", note: "VayalLink under 50 parallel booking requests" },
];

export const skills: { group: string; items: string[] }[] = [
  // TODO: adjust to your real stack
  {
    group: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Motion", "Flutter"],
  },
  {
    group: "Backend & data",
    items: ["Node.js", "FastAPI", "Python", "PostgreSQL", "Supabase", "SQLite"],
  },
  {
    group: "AI / ML",
    items: ["RAG", "ChromaDB", "Ollama", "Reinforcement learning"],
  },
  {
    group: "Tools",
    items: ["Git & GitHub", "Docker", "Vercel", "Google Cloud Run", "pytest"],
  },
];

export type Project = {
  title: string;
  category: string;
  year: string;
  role: string;
  metrics: { value: string; label: string }[];
  emoji: string;
  description: string;
  tags: string[];
  live?: string;
  code?: string;
  featured?: boolean;
  /** Tailwind gradient classes for the card header */
  gradient: string;
};

export const projects: Project[] = [
  {
    title: "Coconut — Food4Code",
    category: "Full-stack",
    year: "2025 – 2026",
    role: "Solo developer", // TODO: check
    metrics: [
      { value: "Live", label: "Realtime orders" },
      { value: "2", label: "Payment modes" },
      { value: "100%", label: "Tables with RLS" },
    ],
    emoji: "🥥",
    description:
      "Campus canteen ordering app: live menus, bag & checkout, Razorpay or pay-at-counter, real-time order status, and a kitchen board for staff. Built for patchy connections.",
    tags: ["Next.js 15", "Supabase", "Realtime", "Razorpay", "Aceternity UI"],
    live: "https://food4-code.vercel.app",
    code: "", // TODO: add the GitHub URL if the repo is public
    featured: true,
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
  },
  {
    title: "VayalLink",
    category: "Mobile + AI",
    year: "2026",
    role: "Solo developer", // TODO: check
    metrics: [
      { value: "3", label: "Languages by voice" },
      { value: "0", label: "Overbookings at 50 req" },
    ],
    emoji: "🌾",
    description:
      "Book farm machinery by talking in Malayalam, Manglish or English. Finds owners who are actually free, quotes the price up front and warns about rain.",
    tags: ["Flutter", "FastAPI", "SQLAlchemy", "Speech", "Docker"],
    live: "https://vayallink-452034711810.asia-south1.run.app",
    code: "https://github.com/Sidhu-985/VayalLink", // TODO: check the repo is public
    gradient: "from-lime-400 via-green-500 to-emerald-700",
  },
  {
    title: "Local RAG",
    category: "AI / Backend",
    year: "2026",
    role: "Solo developer", // TODO: check
    metrics: [
      { value: "85%", label: "Answer accuracy" },
      { value: "25", label: "Unit / API tests" },
    ],
    emoji: "📚",
    description:
      "Ask questions about your own documents, fully offline. Answers cite the passages they came from; no API keys and no data leaves the machine.",
    tags: ["FastAPI", "ChromaDB", "Ollama", "pytest"],
    code: "https://github.com/Sidhu-985/RAG", // TODO: check the repo is public
    gradient: "from-sky-400 via-blue-500 to-indigo-600",
  },
  {
    title: "Rationale",
    category: "AI agents",
    year: "2026",
    role: "Codegeist 2026 entry", // TODO: check
    metrics: [
      { value: "2", label: "Atlassian apps" },
      { value: "Rovo", label: "Agent powered" },
    ],
    emoji: "🧭",
    description:
      "Finds the reasoning behind Jira work: what was decided, what was rejected, what's still open, and when two decisions contradict each other.",
    tags: ["Atlassian Forge", "Rovo agents", "Jira", "Confluence"],
    code: "https://github.com/Sidhu-985/rationale", // TODO: check the repo is public
    gradient: "from-violet-400 via-purple-500 to-fuchsia-600",
  },
  {
    title: "Dysgraphia Tutor",
    category: "Research",
    year: "2026",
    role: "Final-year project", // TODO: check
    metrics: [],
    emoji: "✍️",
    description:
      "Final-year project: an adaptive handwriting tutor for children with dysgraphia, using reinforcement learning to pick the next exercise.", // TODO: check this description
    tags: ["Reinforcement learning", "Python"], // TODO
    gradient: "from-amber-400 via-orange-500 to-rose-500",
  },
];

export const experience: {
  period: string;
  title: string;
  org: string;
  points: string[];
}[] = [
  // TODO: add internships, roles, education. Newest first.
  {
    period: "2026",
    title: "Shipped Coconut to production",
    org: "Personal project",
    points: [
      "Finished the hackathon prototype: payments, live order board, row-level security.",
      "Deployed on Vercel with Supabase.",
    ],
  },
  {
    period: "2025",
    title: "Hacksagon — Web Development track",
    org: "Hackathon", // TODO: check the year and add any result
    points: ["Built the first version of Coconut, a canteen ordering app."],
  },
  {
    period: "2023 – 2027",
    title: "B.Tech, Computer Science", // TODO: degree & branch
    org: "Your College", // TODO
    points: ["TODO: CGPA, clubs, relevant coursework."],
  },
];

export const contact = {
  email: "sidharthsunil985@gmail.com",
  github: "https://github.com/Sidhu-985",
  linkedin: "", // TODO: e.g. "https://www.linkedin.com/in/your-handle"
  twitter: "", // optional
};
