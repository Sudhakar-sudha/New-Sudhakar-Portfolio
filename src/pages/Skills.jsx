import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../lib/motion";
import { Code, Server, Terminal, Database, Wrench, Cloud, Bot, Network, BrainCircuit } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code,
    description:
      "Building modern, responsive, and dynamic interfaces using React, Next.js, and Tailwind CSS.",
    skills: [
      { name: "React / Next.js", tier: "daily" },
      { name: "React Native", tier: "daily" },
      { name: "Tailwind CSS", tier: "daily" },
      { name: "JavaScript", tier: "daily" },
      { name: "HTML5 / CSS3", tier: "daily" },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    description:
      "Crafting APIs, business logic, and authentication systems with Node.js and Python frameworks.",
    skills: [
      { name: "Node.js / Express.js", tier: "daily" },
      { name: "Python / Flask / FastAPI", tier: "comfortable" },
      { name: "Redux", tier: "comfortable" },
      { name: "Next.js (API Routes)", tier: "comfortable" },
    ],
  },
  {
    title: "Programming Languages",
    icon: Terminal,
    description:
      "Strong foundation in programming languages that power full-stack and backend solutions.",
    skills: [
      { name: "C", tier: "daily" },
      { name: "Java", tier: "comfortable" },
      { name: "Python", tier: "comfortable" },
    ],
  },
  {
    title: "Database & Storage",
    icon: Database,
    description:
      "Designing efficient schemas, handling queries, and optimizing data operations for performance.",
    skills: [
      { name: "MongoDB", tier: "daily" },
      { name: "MySQL", tier: "daily" },
      { name: "PostgreSQL", tier: "comfortable" },
      { name: "SQLite", tier: "learning" },
    ],
  },
  {
    title: "Tools & Others",
    icon: Wrench,
    description:
      "Version control, debugging, and productivity tools that enhance development efficiency.",
    skills: [
      { name: "Git / GitHub", tier: "daily" },
      { name: "VS Code / Postman", tier: "daily" },
      { name: "Node / NVM", tier: "daily" },
      { name: "Android Studio", tier: "learning" },
    ],
  },
  {
    title: "Cloud & Deployment",
    icon: Cloud,
    description:
      "Utilizing cloud tools and deployment services for hosting, media management, and scalability.",
    skills: [
      { name: "MongoDB Atlas", tier: "daily" },
      { name: "Cloudinary", tier: "daily" },
      { name: "Vercel", tier: "comfortable" },
      { name: "Hostinger Deployment", tier: "comfortable" },
      { name: "Docker", tier: "learning" },
    ],
  },
  {
    title: "AI Tools",
    icon: Bot,
    description:
      "AI coding assistants I work with to plan, build, review and debug faster.",
    skills: [
      { name: "Claude", tier: "daily" },
      { name: "Antigravity", tier: "daily" },
      { name: "Codex", tier: "daily" },
    ],
  },
  {
    title: "AI Integration",
    icon: Network,
    description:
      "Connecting AI models to real tools and to your own documents and data.",
    skills: [
      { name: "MCP (Model Context Protocol)", tier: "comfortable" },
      { name: "RAG (Retrieval-Augmented Generation)", tier: "comfortable" },
    ],
  },
  {
    title: "Machine Learning",
    icon: BrainCircuit,
    description:
      "Preparing data, then training and testing models with Python in the cloud.",
    skills: [
      { name: "Python Machine Learning", tier: "comfortable" },
      { name: "Google Colab", tier: "comfortable" },
      { name: "Model Training", tier: "comfortable" },
    ],
  },
];

const TABS = ["All", ...skillCategories.map((c) => c.title)];

/* ------------------------------------------------------------------ */
/* Skill levels (instead of self-rated percentages)                    */
/* ------------------------------------------------------------------ */

// Edit a skill's `tier` above to move it between groups.
const TIERS = [
  { id: "daily", label: "Use daily", dots: 3 },
  { id: "comfortable", label: "Comfortable", dots: 2 },
  { id: "learning", label: "Learning", dots: 1 },
];

function LevelDots({ dots }) {
  return (
    <span className="flex gap-1" aria-hidden="true">
      {[1, 2, 3].map((d) => (
        <span key={d} className={`h-1.5 w-1.5 rounded-full ${d <= dots ? "bg-royal" : "bg-gray-300"}`} />
      ))}
    </span>
  );
}

function SkillGroups({ skills, reduce }) {
  return (
    <div className="space-y-5">
      {TIERS.map((tier) => {
        const items = skills.filter((s) => s.tier === tier.id);
        if (!items.length) return null;
        return (
          <div key={tier.id}>
            <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate">
              <LevelDots dots={tier.dots} />
              {tier.label}
            </p>
            <ul className="flex flex-wrap gap-2">
              {items.map((skill, i) => (
                <motion.li
                  key={skill.name}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5, ease: EASE }}
                  className="rounded-lg border border-line bg-gray-50 px-3 py-1.5 text-sm font-medium text-darkblue-800 transition-colors duration-300 hover:border-royal"
                >
                  {skill.name}
                </motion.li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

const Skills = () => {
  const reduce = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState("All");

  const visible =
    activeCategory === "All"
      ? skillCategories
      : skillCategories.filter((c) => c.title === activeCategory);

  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden py-10 text-darkblue-800"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-darkblue-500"><span className="font-mono text-gold">04 — </span>Skills</p>
          <h2 className="text-3xl font-bold tracking-tight text-darkblue-800 sm:text-4xl">Technical expertise</h2>
          <p className="mt-3 text-base leading-relaxed text-darkblue-700/70">
            A clear overview of the tools and technologies I use to build robust, scalable products.
          </p>
        </motion.div>

        {/* Category filter (works on every screen size; scrolls sideways on phones) */}
        <div
          role="group"
          aria-label="Filter skills by category"
          className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {TABS.map((tab) => {
            const active = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(tab)}
                className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300
                  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-darkblue-500
                  ${
                    active
                      ? "border-navy bg-navy text-ivory"
                      : "border-lightblue-100 bg-white text-darkblue-600 hover:border-lightblue-300"
                  }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <ul className="mb-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate" aria-label="Skill levels">
          {TIERS.map((tier) => (
            <li key={tier.id} className="flex items-center gap-2">
              <LevelDots dots={tier.dots} />
              {tier.label}
            </li>
          ))}
        </ul>

        {/* Cards */}
        <div
          key={activeCategory}
          className={
            visible.length === 1
              ? "mx-auto grid max-w-md gap-6"
              : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {visible.map((category, i) => {
            const Icon = category.icon;
            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: EASE }}
                className="flex flex-col rounded-2xl border border-line bg-white p-5 transition-colors duration-500
                           hover:border-lightblue-300 sm:p-6"
              >
                {/* Category header */}
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lightblue-50 text-royal"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold leading-snug text-darkblue-800">{category.title}</h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-darkblue-700/70">{category.description}</p>

                <div className="my-5 h-px bg-line" />

                {/* Skills grouped by how often I use them */}
                <SkillGroups skills={category.skills} reduce={reduce} />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;