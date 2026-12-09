import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Database,
  GitBranch,
  GraduationCap,
  Layers,
  MapPin,
  Send,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import {
  ALL_SKILLS,
  EDUCATION_TIMELINE,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SKILL_GROUPS,
} from './data/portfolio';
import { MediaFrame } from './components/MediaFrame';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ResumeSection } from './components/ResumeSection';

const PROJECT_FILTERS: ProjectCategory[] = ['All', 'Artificial Intelligence', 'Web & Systems'];

function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function App() {
  const [selectedSkillGroup, setSelectedSkillGroup] = useState<string>('all');
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState<string>('');
  const [noteCopied, setNoteCopied] = useState<boolean>(false);

  const visibleProjects = useMemo(() => {
    if (projectFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === projectFilter);
  }, [projectFilter]);

  const visibleSkillGroups = useMemo(() => {
    if (selectedSkillGroup === 'all') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((group) => group.id === selectedSkillGroup);
  }, [selectedSkillGroup]);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleCopyIntroMessage = async (event: React.FormEvent) => {
    event.preventDefault();
    const message =
      draftNote.trim() ||
      `Hi Nagaraj, I reviewed your AI & Data Science portfolio and would like to connect regarding software development opportunities.`;
    try {
      await navigator.clipboard.writeText(message);
      setNoteCopied(true);
      window.setTimeout(() => setNoteCopied(false), 2500);
    } catch {
      setNoteCopied(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#050811] text-slate-100">
        {/* Measured ambient atmospheric backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -top-40 left-1/4 h-[34rem] w-[34rem] rounded-full bg-blue-600/12 blur-[140px]" />
          <div className="absolute top-1/3 right-1/5 h-[28rem] w-[28rem] rounded-full bg-violet-600/10 blur-[140px]" />
        </div>

        <Navbar />

        <main className="relative z-10">
          {/* HERO SECTION */}
          <section id="home" className="no-print pt-28 pb-16 sm:pt-36 sm:pb-24">
            <div className="mx-auto max-w-6xl px-6">
              <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Left Column: Typography & Primary Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between lg:col-span-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
                      <span className="font-medium text-blue-400">
                        AI &amp; Data Science Student
                      </span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span>REVA University, Bengaluru</span>
                    </div>

                    <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                      Nagaraj Wagdargi{' '}
                      <span className="block accent-gradient-text">
                        Aspiring Software Developer
                      </span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                      B.Tech undergraduate in Artificial Intelligence &amp; Data Science at REVA
                      University, building practical AI-driven applications, structured relational
                      systems, and clean React web interfaces.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#projects"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl accent-gradient-bg px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <span>View Featured Projects</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-blue-400/40 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>

                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-violet-400/40 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <LinkedInIcon className="h-4 w-4" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </motion.div>

                {/* Right Column: Matching-height Visual Centerpiece */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5"
                >
                  <div className="glass-panel relative h-full min-h-[280px] overflow-hidden rounded-2xl">
                    <MediaFrame
                      src={PROFILE.heroImage}
                      alt={PROFILE.heroImageAlt}
                      fallbackTitle={PROFILE.name}
                      className="h-full w-full object-cover lg:h-full"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/85 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="text-xs font-medium text-blue-300">
                        Bengaluru, Karnataka, India
                      </p>
                      <p className="mt-1 font-display text-sm font-medium text-slate-100">
                        Artificial Intelligence · Full-Stack Web · Relational Data Systems
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Full-width 4-column summary strip below Hero split */}
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="glass-panel rounded-2xl p-5">
                  <p className="text-xs font-medium text-slate-400">Current Program</p>
                  <p className="mt-2 font-display text-base font-semibold text-white">
                    B.Tech AI &amp; Data Science
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-5">
                  <p className="text-xs font-medium text-slate-400">University</p>
                  <p className="mt-2 font-display text-base font-semibold text-white">
                    REVA University, Bengaluru
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-5">
                  <p className="text-xs font-medium text-slate-400">Diploma CSE Academic Record</p>
                  <p className="mt-2 font-mono text-base font-semibold tabular-nums text-blue-300">
                    {PROFILE.diplomaCgpa} CGPA
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-5">
                  <p className="text-xs font-medium text-slate-400">Featured Portfolio Works</p>
                  <p className="mt-2 font-mono text-base font-semibold tabular-nums text-white">
                    {PROJECTS.length} Projects
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ABOUT ME SECTION (Bento Grid) */}
          <section id="about" className="no-print py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-400">About Me</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Engineering Foundation &amp; Focus
                  </h2>
                </div>
              </div>

              <div className="mt-10 grid gap-6 lg:grid-cols-12">
                <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
                  <h3 className="font-display text-xl font-semibold text-white">
                    Bridging Computer Science Fundamentals with Applied AI
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    I am Nagaraj Wagdargi, an Artificial Intelligence &amp; Data Science engineering
                    student at REVA University in Bengaluru. Before joining REVA University, I
                    completed a Diploma in Computer Science and Engineering at Nutan Vidyalaya
                    Society Polytechnic, Kalaburagi with a CGPA of{' '}
                    <span className="font-mono tabular-nums text-blue-300">8.47</span>.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-slate-400">
                    My polytechnic training gave me hands-on discipline in C, Java, SQL, and web
                    development, which I now combine with Python and Artificial Intelligence to
                    design thoughtful applications—from smart study planners and quiz generators to
                    waste classification and campus transit management systems.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                  <div className="glass-panel rounded-2xl p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                        <Code2 className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-base font-semibold text-white">
                        Software &amp; AI Development
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      Writing maintainable Python, Java, and React codebases backed by structured
                      MySQL schemas and clean Git version control.
                    </p>
                  </div>

                  <div className="glass-panel rounded-2xl p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-base font-semibold text-white">
                        Based in Bengaluru
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      Open to software engineering internships, AI &amp; data science collaborations,
                      and academic technical initiatives in Bengaluru and remotely.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* EDUCATION TIMELINE SECTION */}
          <section id="education" className="no-print py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6">
              <div>
                <p className="text-sm font-medium text-blue-400">Education</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Academic Timeline
                </h2>
              </div>

              <div className="relative mt-10 space-y-6">
                {EDUCATION_TIMELINE.map((entry, index) => (
                  <motion.article
                    key={entry.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                          <GraduationCap className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                            <span className="font-mono tabular-nums text-blue-300">
                              0{index + 1}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{entry.status}</span>
                            <span aria-hidden="true">·</span>
                            <span>{entry.location}</span>
                          </div>
                          <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                            {entry.degree}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-slate-300">
                            {entry.institution}
                          </p>
                        </div>
                      </div>

                      {entry.highlight && (
                        <div className="shrink-0 font-mono text-sm font-semibold tabular-nums text-blue-300 sm:text-right">
                          {entry.highlight}
                        </div>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:pl-15">
                      {entry.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400 sm:pl-15">
                      <span className="text-slate-500">Focus:</span>
                      {entry.focusAreas.map((area, areaIdx) => (
                        <span key={area} className="inline-flex items-center gap-2.5 text-slate-300">
                          {area}
                          {areaIdx < entry.focusAreas.length - 1 && (
                            <span aria-hidden="true" className="text-slate-600">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* TECHNICAL SKILLS SECTION (Bento Layout) */}
          <section id="skills" className="no-print py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6">
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-400">Technical Skills</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Languages, Frameworks &amp; Tools
                  </h2>
                </div>

                {/* Interactive filter tabs */}
                <div
                  role="tablist"
                  aria-label="Filter skills by category"
                  className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-slate-900/70 p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedSkillGroup === 'all'}
                    onClick={() => setSelectedSkillGroup('all')}
                    className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      selectedSkillGroup === 'all'
                        ? 'accent-gradient-bg text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    All ({ALL_SKILLS.length})
                  </button>
                  {SKILL_GROUPS.map((group) => (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedSkillGroup === group.id}
                      onClick={() => setSelectedSkillGroup(group.id)}
                      className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        selectedSkillGroup === group.id
                          ? 'accent-gradient-bg text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {group.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {visibleSkillGroups.map((group) => {
                  const Icon =
                    group.id === 'languages'
                      ? Code2
                      : group.id === 'frontend'
                        ? Layers
                        : group.id === 'ai-data'
                          ? Database
                          : GitBranch;

                  return (
                    <div
                      key={group.id}
                      className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6 sm:p-8"
                    >
                      <div>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-display text-lg font-semibold text-white">
                              {group.title}
                            </h3>
                            <p className="text-xs text-slate-400">
                              <span className="font-mono tabular-nums">{group.skills.length}</span>{' '}
                              Core Technologies
                            </p>
                          </div>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-slate-400">
                          {group.description}
                        </p>
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-2">
                        {group.skills.map((skill) => (
                          <div
                            key={skill}
                            className="flex items-center rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-sm font-medium text-slate-100"
                          >
                            <span className="truncate">{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* FEATURED PROJECTS SECTION (Bento Grid + Interactive Modal) */}
          <section id="projects" className="no-print py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6">
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-400">Featured Projects</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Selected Engineering &amp; AI Work
                  </h2>
                </div>

                {/* Project Category Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter projects by domain"
                  className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-slate-900/70 p-1"
                >
                  {PROJECT_FILTERS.map((category) => (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={projectFilter === category}
                      onClick={() => setProjectFilter(category)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        projectFilter === category
                          ? 'accent-gradient-bg text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
                {visibleProjects.map((project, index) => {
                  const isWide =
                    projectFilter === 'All' && (index === 0 || index === 1);
                  const spanClass = isWide ? 'lg:col-span-3' : 'lg:col-span-2';

                  return (
                    <motion.button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveProject(project)}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.3, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className={`glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${spanClass}`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                        <MediaFrame
                          src={project.image}
                          alt={project.imageAlt}
                          fallbackTitle={project.title}
                          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D1A] via-[#090D1A]/20 to-transparent" />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs font-medium">
                            <span className="text-blue-400">{project.category}</span>
                            <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-300" />
                          </div>

                          <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white group-hover:text-blue-200 transition-colors">
                            {project.title}
                          </h3>

                          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/[0.08] pt-4 text-xs text-slate-300">
                          {project.technologies.map((tech, techIndex) => (
                            <span key={tech} className="inline-flex items-center gap-2">
                              {tech}
                              {techIndex < project.technologies.length - 1 && (
                                <span aria-hidden="true" className="text-slate-600">
                                  ·
                                </span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* RESUME SECTION */}
          <ResumeSection />

          {/* CONTACT SECTION */}
          <section id="contact" className="no-print py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-6">
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Left Column: Verified Contact & Social Channels */}
                <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-6">
                  <div>
                    <p className="text-sm font-medium text-blue-400">Connect</p>
                    <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
                      Let&apos;s Build Together
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-slate-300">
                      Looking for software development internships, AI &amp; data science project
                      collaborations, or engineering discussions? Reach out directly via LinkedIn or
                      explore my code repositories on GitHub.
                    </p>
                  </div>

                  <div className="mt-8 space-y-3">
                    <div className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3.5">
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">Location</p>
                        <p className="truncate text-sm font-medium text-white">
                          {PROFILE.location}
                        </p>
                      </div>
                      <MapPin className="h-4 w-4 shrink-0 text-blue-400" />
                    </div>

                    <div className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3.5">
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">GitHub</p>
                        <a
                          href={PROFILE.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block truncate text-sm font-medium text-blue-300 hover:text-blue-200"
                        >
                          github.com/rajj0777
                        </a>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy('github', PROFILE.github)}
                          aria-label="Copy GitHub URL"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
                        >
                          {copiedKey === 'github' ? (
                            <Check className="h-4 w-4 text-emerald-400" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                        <a
                          href={PROFILE.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open GitHub profile"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3.5">
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">LinkedIn</p>
                        <a
                          href={PROFILE.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block truncate text-sm font-medium text-blue-300 hover:text-blue-200"
                        >
                          linkedin.com/in/nagaraj-wagdargi-6a861b433
                        </a>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy('linkedin', PROFILE.linkedin)}
                          aria-label="Copy LinkedIn URL"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white"
                        >
                          {copiedKey === 'linkedin' ? (
                            <Check className="h-4 w-4 text-emerald-400" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                        <a
                          href={PROFILE.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open LinkedIn profile"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Recruiter Message Composer (Client-side Copy & Open LinkedIn) */}
                <form
                  onSubmit={handleCopyIntroMessage}
                  className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-6"
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Draft a Message for LinkedIn
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      Compose a quick note for internships, project inquiries, or academic
                      collaboration. Copy it in one click and send directly on LinkedIn.
                    </p>

                    <label
                      htmlFor="recruiter-note"
                      className="mt-6 block text-xs font-medium text-slate-300"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="recruiter-note"
                      rows={5}
                      value={draftNote}
                      onChange={(e) => setDraftNote(e.target.value)}
                      placeholder="Hi Nagaraj, I reviewed your AI & Data Science portfolio and would like to connect regarding..."
                      className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#050811]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl accent-gradient-bg px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      {noteCopied ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-blue-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <Send className="h-4 w-4" />
                      <span>Open LinkedIn</span>
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="no-print relative z-10 border-t border-white/[0.08] bg-[#04060D] py-10">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-semibold text-white">{PROFILE.name}</p>
              <p className="mt-1 text-xs text-slate-400">
                B.Tech in Artificial Intelligence &amp; Data Science · REVA University, Bengaluru
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
              <a href="#about" className="transition-colors hover:text-white">
                About
              </a>
              <a href="#education" className="transition-colors hover:text-white">
                Education
              </a>
              <a href="#projects" className="transition-colors hover:text-white">
                Projects
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="mx-auto mt-8 max-w-6xl border-t border-white/[0.06] px-6 pt-6 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Nagaraj Wagdargi. All rights reserved.</p>
          </div>
        </footer>

        {/* PRINT-ONLY CLEAN RESUME VIEW */}
        <div className="print-only-sheet hidden p-8">
          <h1 className="text-2xl font-bold">{PROFILE.name}</h1>
          <p className="mt-1 text-sm">{PROFILE.role}</p>
          <p className="mt-1 text-xs">
            {PROFILE.location} · GitHub: {PROFILE.github} · LinkedIn: {PROFILE.linkedin}
          </p>

          <h2 className="mt-6 text-sm font-bold uppercase">Education</h2>
          <div className="mt-2 space-y-2 text-xs">
            {EDUCATION_TIMELINE.map((edu) => (
              <div key={edu.id}>
                <p className="font-semibold">
                  {edu.degree} — {edu.institution}
                </p>
                <p>{edu.highlight ? `${edu.status} · ${edu.highlight}` : edu.status}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-6 text-sm font-bold uppercase">Technical Skills</h2>
          <p className="mt-2 text-xs">{ALL_SKILLS.join(', ')}</p>

          <h2 className="mt-6 text-sm font-bold uppercase">Projects</h2>
          <div className="mt-2 space-y-2 text-xs">
            {PROJECTS.map((proj) => (
              <div key={proj.id}>
                <p className="font-semibold">{proj.title}</p>
                <p>{proj.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* INTERACTIVE PROJECT MODAL */}
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      </div>
    </MotionConfig>
  );
}
