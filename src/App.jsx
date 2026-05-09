import { useMemo, useState } from "react";
import {
  BarChart3,
  BookOpen,
  Bot,
  Brain,
  BriefcaseBusiness,
  ChevronDown,
  ClipboardList,
  CloudCog,
  Code2,
  Compass,
  Database,
  GraduationCap,
  Layers,
  LineChart,
  Search,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import {
  freelanceIdeas,
  projectIdeas,
  resources,
  roadmap,
  roles,
  sections,
  selectionProcess,
  skillGroups,
} from "./data";

const sectionIcons = {
  skills: BookOpen,
  work: Users,
  projects: Layers,
  freelance: BriefcaseBusiness,
  selection: ClipboardList,
  roadmap: Compass,
};

const skillIcons = {
  sql: Database,
  excel: BarChart3,
  python: Code2,
  numpy: Brain,
  pandas: LineChart,
  visualization: BarChart3,
  statistics: Target,
  "machine-learning": Brain,
  "scikit-learn": Layers,
  pytorch: Bot,
  tensorflow: Bot,
  "data-engineering": Database,
  mlops: CloudCog,
  llm: Sparkles,
  communication: Users,
};

const roleIcons = {
  analyst: BarChart3,
  scientist: Brain,
  engineer: Bot,
};

function searchableText(value) {
  if (value == null) return "";
  if (Array.isArray(value)) return value.map(searchableText).join(" ");
  if (typeof value === "object") return Object.values(value).map(searchableText).join(" ");
  return String(value).toLowerCase();
}

function matchesQuery(item, query) {
  if (!query.trim()) return true;
  return searchableText(item).includes(query.trim().toLowerCase());
}

function ExpandableCard({ title, label, icon: Icon = Sparkles, children, defaultOpen = false, forceOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const open = isOpen || forceOpen;
  const contentId = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-content`;

  return (
    <article className={`expand-card ${open ? "is-open" : ""}`}>
      <button
        className="expand-head"
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span className="card-icon" aria-hidden="true">
          <Icon size={20} strokeWidth={2.2} />
        </span>
        <span className="expand-title-group">
          <span className="eyebrow">{label}</span>
          <span className="expand-title">{title}</span>
        </span>
        <ChevronDown className="chevron" size={20} aria-hidden="true" />
      </button>
      {open && (
        <div id={contentId} className="expand-body">
          {children}
        </div>
      )}
    </article>
  );
}

function Section({ id, title, kicker, children, activeSection }) {
  if (activeSection !== "all" && activeSection !== id) return null;
  const Icon = sectionIcons[id] || Sparkles;

  return (
    <section className="content-section" id={id}>
      <div className="section-heading">
        <span className="section-icon" aria-hidden="true">
          <Icon size={22} />
        </span>
        <div>
          <p>{kicker}</p>
          <h2>{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

function PillList({ items }) {
  return (
    <div className="pill-list">
      {items.map((item) => (
        <span className="info-pill" key={item}>
          {item}
        </span>
      ))}
    </div>
  );
}

function EmptyState({ query }) {
  return (
    <div className="empty-state">
      <Sparkles size={24} aria-hidden="true" />
      <p>No cards match "{query}". Try a tool, topic, or role keyword.</p>
    </div>
  );
}

export default function App() {
  const [activeRoleId, setActiveRoleId] = useState("analyst");
  const [activeSection, setActiveSection] = useState("all");
  const [query, setQuery] = useState("");

  const activeRole = roles.find((role) => role.id === activeRoleId);
  const RoleIcon = roleIcons[activeRole.id];
  const isSearching = query.trim().length > 0;

  const roleSkills = useMemo(
    () => skillGroups.filter((skill) => skill.roles.includes(activeRoleId) && matchesQuery(skill, query)),
    [activeRoleId, query]
  );

  const roleProjects = useMemo(
    () => projectIdeas.filter((project) => project.roles.includes(activeRoleId) && matchesQuery(project, query)),
    [activeRoleId, query]
  );

  const roleFreelance = useMemo(
    () => freelanceIdeas.filter((idea) => idea.roles.includes(activeRoleId) && matchesQuery(idea, query)),
    [activeRoleId, query]
  );

  const selectionCards = useMemo(
    () => selectionProcess.filter((step) => matchesQuery(step, query)),
    [query]
  );

  const roleMatches = matchesQuery(activeRole, query);
  const roadmapMatches = roadmap.filter((item) => matchesQuery(item, query));

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Kawaii Data Career Hub home">
          <span className="brand-mark" aria-hidden="true">
            <Sparkles size={19} />
          </span>
          <span>Kawaii Data Career Hub</span>
        </a>
        <nav className="top-links" aria-label="Main navigation">
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#roadmap">Roadmap</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-grid" aria-labelledby="page-title">
          <div className="hero-copy">
            <p className="soft-kicker">Data analysis, data science, and machine learning</p>
            <h1 id="page-title">Your cozy career study hub.</h1>
            <p className="hero-lede">
              A warm, organized place to revisit the exact skills, daily work, interview path, project ideas, and
              freelance opportunities for modern data careers.
            </p>

            <div className="search-box">
              <Search size={20} aria-hidden="true" />
              <label className="sr-only" htmlFor="site-search">
                Find a topic
              </label>
              <input
                id="site-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search SQL, pandas, PyTorch, freelance, interviews..."
              />
            </div>
          </div>

          <div className="hero-art-panel" aria-label="Kawaii data study illustration">
            <img src="/assets/kawaii-data-study.webp" alt="Kawaii study desk with data charts and laptop" />
          </div>
        </section>

        <section className="controls-panel" aria-label="Career filters">
          <div className="control-block">
            <p className="control-label">Role</p>
            <div className="segmented-control" role="tablist" aria-label="Career role">
              {roles.map((role) => {
                const Icon = roleIcons[role.id];
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="tab"
                    aria-selected={activeRoleId === role.id}
                    className={activeRoleId === role.id ? "is-active" : ""}
                    onClick={() => setActiveRoleId(role.id)}
                  >
                    <Icon size={18} aria-hidden="true" />
                    {role.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="control-block">
            <p className="control-label">Section</p>
            <div className="segmented-control section-control" aria-label="Content section">
              {sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  aria-pressed={activeSection === section.id}
                  className={activeSection === section.id ? "is-active" : ""}
                  onClick={() => setActiveSection(section.id)}
                >
                  {section.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className={`role-panel accent-${activeRole.accent}`} aria-labelledby="role-title">
          <div className="role-title-row">
            <span className="role-icon" aria-hidden="true">
              <RoleIcon size={26} />
            </span>
            <div>
              <p className="soft-kicker">Current path</p>
              <h2 id="role-title">{activeRole.name}</h2>
            </div>
          </div>
          <p className="role-tagline">{activeRole.tagline}</p>
          <p className="role-summary">{activeRole.summary}</p>
          <div className="quick-path-grid">
            {activeRole.quickPath.map((item, index) => (
              <div className="quick-step" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <Section id="work" title="Day-to-Day Work" kicker="What professionals actually do" activeSection={activeSection}>
          {roleMatches ? (
            <div className="two-column">
              <div className="note-panel">
                <h3>{activeRole.name} rhythm</h3>
                <ul className="clean-list">
                  {activeRole.dayToDay.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="note-panel">
                <h3>Interview focus</h3>
                <ul className="clean-list">
                  {activeRole.interviewFocus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <EmptyState query={query} />
          )}
        </Section>

        <Section id="skills" title="Detailed Skill Map" kicker="Specific topics worth learning" activeSection={activeSection}>
          {roleSkills.length ? (
            <div className="card-grid">
              {roleSkills.map((skill) => {
                const Icon = skillIcons[skill.id] || BookOpen;
                return (
                  <ExpandableCard
                    key={skill.id}
                    title={skill.title}
                    label={skill.level}
                    icon={Icon}
                    defaultOpen={skill.id === "sql"}
                    forceOpen={isSearching}
                  >
                    <p className="card-summary">{skill.summary}</p>
                    <PillList items={skill.topics} />
                    <div className="practice-box">
                      <strong>Practice target:</strong> {skill.practice}
                    </div>
                  </ExpandableCard>
                );
              })}
            </div>
          ) : (
            <EmptyState query={query} />
          )}
        </Section>

        <Section id="projects" title="Realistic Work and Portfolio Ideas" kicker="Build evidence, not just notes" activeSection={activeSection}>
          <div className="example-strip">
            {activeRole.examples.map((example) => (
              <article className="example-card" key={example.title}>
                <h3>{example.title}</h3>
                <p>{example.detail}</p>
              </article>
            ))}
          </div>

          {roleProjects.length ? (
            <div className="compact-grid">
              {roleProjects.map((project) => (
                <article className="compact-card" key={project.title}>
                  <GraduationCap size={22} aria-hidden="true" />
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState query={query} />
          )}
        </Section>

        <Section id="freelance" title="Freelance Opportunities" kicker="Services people actually buy" activeSection={activeSection}>
          {roleFreelance.length ? (
            <div className="compact-grid">
              {roleFreelance.map((idea) => (
                <article className="compact-card" key={idea.title}>
                  <BriefcaseBusiness size={22} aria-hidden="true" />
                  <h3>{idea.title}</h3>
                  <p>{idea.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState query={query} />
          )}
          <div className="client-fit-panel">
            <h3>Before accepting freelance work</h3>
            <PillList
              items={[
                "Confirm what data exists",
                "Define the decision the work supports",
                "Agree on success metrics",
                "Clarify one-time versus recurring support",
                "Respect privacy and data access boundaries",
              ]}
            />
          </div>
        </Section>

        <Section id="selection" title="Selection Process" kicker="How hiring usually works" activeSection={activeSection}>
          {selectionCards.length ? (
            <div className="timeline">
              {selectionCards.map((step, index) => (
                <article className="timeline-item" key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState query={query} />
          )}
        </Section>

        <Section id="roadmap" title="Recommended Learning Order" kicker="A practical path from beginner to employable" activeSection={activeSection}>
          {roadmapMatches.length ? (
            <div className="roadmap-grid">
              {roadmapMatches.map((item, index) => (
                <article className="roadmap-step" key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState query={query} />
          )}

          <div className="source-panel">
            <h3>Useful references</h3>
            <div className="resource-list">
              {resources.map((resource) => (
                <a href={resource.url} key={resource.url} target="_blank" rel="noreferrer">
                  {resource.label}
                </a>
              ))}
            </div>
          </div>
        </Section>
      </main>

      <a className="back-to-top" href="#top" aria-label="Back to top">
        <ChevronDown size={20} aria-hidden="true" />
      </a>
    </div>
  );
}
