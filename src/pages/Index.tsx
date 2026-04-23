import { motion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import {
  GraduationCap,
  Mail,
  Phone,
  Linkedin,
  Youtube,
  BookOpen,
  Code2,
  Users,
  Calendar,
  MapPin,
  ArrowUpRight,
  Sparkles,
  Cpu,
  Sigma,
  PenLine,
  School,
  Cake,
  Download,
  Languages as LanguagesIcon,
  CheckCircle2,
} from "lucide-react";

/* ---------- Data ---------- */

const experience = [
  { role: "Maths & Computer Science Tutor", place: "Online & Academies", note: "Private tuition, exam prep" },
  { role: "Computer Science Lecturer", place: "Govt. Khawaja Rafiq College", note: "Higher secondary CS" },
  { role: "CS & Robotics Teacher", place: "American Lycetuff School — DHA Campus, Lahore", note: "Robotics curriculum" },
  { role: "Computer Science Teacher", place: "American Lycetuff School — Garden Town, Lahore", note: "Middle & secondary" },
  { role: "CS Teacher (O / A Levels)", place: "iGA Academy, DHA Phase 3", note: "Cambridge syllabus" },
  { role: "Maths & Computer Lecturer", place: "Sir Syed School & College, Lahore", note: "Intermediate level" },
  { role: "Computer Teacher", place: "Unique Academy, DHA Lahore", note: "Foundational CS" },
  { role: "Maths & Computer Lecturer", place: "Various Institutes — Lahore & Bahawalpur", note: "Multi-level instruction" },
];

const education = [
  { deg: "MCS", inst: "Islamia University of Bahawalpur", focus: "Master of Computer Science" },
  { deg: "B.Ed.", inst: "Islamia University of Bahawalpur", focus: "Bachelor of Education" },
  { deg: "B.Sc.", inst: "Islamia University of Bahawalpur", focus: "Mathematics & Computer Science" },
];

const projects = [
  {
    tag: "YouTube Channel",
    title: "Bloom Online Academy",
    desc: "Educational content creator on YouTube — lessons and study material for Mathematics and Computer Science learners.",
    meta: ["Video lessons", "Educational content", "@BloomOnlineAcademy"],
    href: "https://www.youtube.com/@BloomOnlineAcademy",
    icon: Youtube,
    cta: "Watch on YouTube",
  },
  {
    tag: "Cambridge Teaching",
    title: "O / A Level Computer Science",
    desc: "Teaching Cambridge O and A Level Computer Science at iGA Academy, DHA Phase 3 — guiding students through theory and exam preparation.",
    meta: ["Cambridge syllabus", "O Level", "A Level"],
    icon: Code2,
    cta: "Get in touch",
  },
  {
    tag: "Robotics",
    title: "Robotics & Computer Science Class",
    desc: "Led Computer Science and Robotics classes at American Lycetuff School, DHA Campus, Lahore — introducing students to practical CS concepts.",
    meta: ["Robotics", "Practical CS", "School curriculum"],
    icon: Cpu,
    cta: "Get in touch",
  },
  {
    tag: "Online & Academies",
    title: "Maths & CS Tutoring",
    desc: "One-to-one and small-group tuition for SSC and HSSC students across Lahore and online — covering Mathematics and Computer Science.",
    meta: ["SSC", "HSSC", "Online & in-person"],
    icon: Sigma,
    cta: "Book a session",
  },
];

const skillsCore = [
  { label: "Mathematics Teaching", level: 95, icon: Sigma, note: "Algebra, calculus, geometry, statistics" },
  { label: "Computer Science Teaching", level: 95, icon: Code2, note: "Theory, programming, problem-solving" },
  { label: "Online Teaching", level: 90, icon: Users, note: "Zoom / Meet, digital whiteboards" },
  { label: "Lesson Planning", level: 92, icon: PenLine, note: "Scheme of work, weekly plans" },
  { label: "Student Assessment", level: 88, icon: BookOpen, note: "Diagnostic & formative" },
  { label: "Robotics & Practical CS", level: 80, icon: Cpu, note: "Sensors, microcontrollers" },
];

const curricula = ["SSC", "HSSC", "O Level", "A Level"];
const teachingModes = ["Classroom Teaching", "Online Teaching", "One-to-one Tutoring", "Small Group"];
const languages = [
  { name: "Urdu", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Punjabi", level: "Native" },
];

/* ---------- Motion ---------- */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.05, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] },
  }),
};

/* ---------- Page ---------- */

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

const Index = () => {
  const [activeSection, setActiveSection] = useState<string>("home");

  // Smooth-scroll behaviour for anchor links (with sticky-header offset)
  useEffect(() => {
    const previous = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = previous;
    };
  }, []);

  // Active section highlight via IntersectionObserver
  useEffect(() => {
    const sections = NAV_ITEMS
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // pick the entry most in view
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        // Account for the 64px sticky header; trigger near the upper third
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground paper-grain selection:bg-gold/30 scroll-smooth">
      {/* ============ NAV ============ */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border/60">
        <div className="container flex items-center justify-between h-16">
          <a href="#home" className="font-display text-xl tracking-tight">
            M<span className="text-gold">·</span>N<span className="text-gold">·</span>Ahsan
          </a>
          <nav className="hidden md:flex gap-1 text-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-3 py-2 transition-colors ${
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute left-3 right-3 -bottom-px h-[2px] bg-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>
          <a
            href="#contact"
            className="text-xs font-mono-c uppercase tracking-[0.18em] border border-foreground/80 px-3 py-2 hover:bg-foreground hover:text-background transition-colors"
          >
            Get in touch
          </a>
        </div>

        {/* Mobile section indicator */}
        <div className="md:hidden border-t border-border/60 bg-background/80">
          <div className="container flex items-center justify-between h-9 text-xs">
            <span className="font-mono-c uppercase tracking-[0.2em] text-muted-foreground">
              {String(NAV_ITEMS.findIndex((n) => n.id === activeSection) + 1).padStart(2, "0")}
              <span className="mx-2 text-foreground/30">/</span>
              <span className="text-foreground">
                {NAV_ITEMS.find((n) => n.id === activeSection)?.label ?? "Home"}
              </span>
            </span>
            <div className="flex gap-1">
              {NAV_ITEMS.map((n) => (
                <span
                  key={n.id}
                  className={`h-1 w-4 rounded-full transition-colors ${
                    activeSection === n.id ? "bg-gold" : "bg-foreground/15"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ============ 01 — HOME ============ */}
      <section id="home" className="relative overflow-hidden">
        <div className="container pt-20 pb-28 md:pt-32 md:pb-40">
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="flex items-center gap-3 mb-8">
            <span className="h-px w-10 bg-foreground/60" />
            <span className="font-mono-c text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              01 — Home · Lahore, Pakistan
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            custom={1}
            variants={fadeUp}
            className="font-display text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.95] tracking-tight text-balance"
          >
            Muhammad <br />
            <span className="italic text-gold">Nadeem</span> Ahsan
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            custom={2}
            variants={fadeUp}
            className="mt-10 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed"
          >
            Two decades teaching <em className="font-display text-foreground">Mathematics</em> and{" "}
            <em className="font-display text-foreground">Computer Science</em> — guiding SSC, HSSC, O Level and A Level
            students from first principles to fluency, in classrooms and online.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            custom={3}
            variants={fadeUp}
            className="mt-12 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3.5 text-sm font-medium hover:bg-foreground/90 transition-colors"
            >
              Book a session
              <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-foreground/30 hover:border-foreground transition-colors"
            >
              <Sparkles className="size-4 text-gold" />
              See projects
            </a>
            <a
              href="/Muhammad-Nadeem-Ahsan-CV.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <Download className="size-4" />
              Download CV
            </a>
          </motion.div>

          {/* Quick contact strip */}
          <motion.div
            initial="hidden"
            animate="show"
            custom={4}
            variants={fadeUp}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground"
          >
            <a href="mailto:ndmahsan@gmail.com" className="inline-flex items-center gap-2 hover:text-foreground transition-colors">
              <Mail className="size-4 text-gold" /> ndmahsan@gmail.com
            </a>
            <a href="tel:+923009623321" className="inline-flex items-center gap-2 hover:text-foreground transition-colors">
              <Phone className="size-4 text-gold" /> 0300 — 9623321
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-gold" /> Lahore, Pakistan
            </span>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            custom={4}
            variants={fadeUp}
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 border-t border-foreground/15 pt-10"
          >
            {[
              { k: "20+", v: "Years teaching" },
              { k: "8", v: "Institutions" },
              { k: "O / A", v: "Level expertise" },
              { k: "1k+", v: "Students mentored" },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-4xl md:text-5xl text-foreground">{s.k}</div>
                <div className="mt-2 text-xs font-mono-c uppercase tracking-[0.18em] text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -bottom-20 md:-right-24 md:-bottom-40 font-display italic text-[20rem] md:text-[32rem] leading-none text-foreground/[0.04] select-none"
        >
          ƒ(x)
        </div>
      </section>

      {/* ============ 02 — ABOUT ============ */}
      <section id="about" className="border-t border-foreground/10 bg-paper-deep/40">
        <div className="container py-24 md:py-32">
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <span className="font-mono-c text-[11px] uppercase tracking-[0.25em] text-gold">— 02 / About</span>
              <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">A teacher, first.</h2>
            </div>
            <div className="md:col-span-7 md:col-start-6 space-y-6 text-lg leading-relaxed text-foreground/85">
              <p>
                I'm a Mathematics and Computer Science educator based in Lahore. Over two decades I've taught across
                public colleges, premier private schools, and one-to-one online — from primary classrooms to{" "}
                <span className="font-display italic">A Level Cambridge candidates</span>.
              </p>
              <p className="text-muted-foreground">
                My approach is patient and structured. Strong fundamentals, clear lesson plans, and assessment that
                actually moves the needle on student performance.
              </p>

              <ul className="pt-4 grid sm:grid-cols-2 gap-x-6 gap-y-3 text-base">
                {[
                  "Experienced Math & CS teacher",
                  "SSC, HSSC, O & A Level",
                  "Online & classroom teaching",
                  "Lesson planning & assessment",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2 text-foreground/80">
                    <CheckCircle2 className="size-4 text-gold mt-1 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Fast facts panel */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 border border-foreground/15 bg-card divide-x divide-foreground/15">
            {[
              { icon: MapPin, label: "Based in", value: "Lahore, Pakistan" },
              { icon: Cake, label: "Date of birth", value: "11 Oct 1978" },
              { icon: School, label: "Alma mater", value: "IUB" },
              { icon: Youtube, label: "YouTube", value: "@BloomOnlineAcademy" },
            ].map((f) => (
              <div key={f.label} className="p-5 md:p-6">
                <div className="flex items-center gap-2 font-mono-c text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  <f.icon className="size-3.5 text-gold" /> {f.label}
                </div>
                <div className="mt-2 font-display text-lg md:text-xl text-foreground/90 break-words">
                  {f.value}
                </div>
              </div>
            ))}
          </div>

          {/* Experience timeline */}
          <div className="mt-24">
            <div className="flex items-baseline justify-between mb-10">
              <h3 className="font-display text-2xl md:text-3xl">Experience</h3>
              <span className="font-mono-c text-[11px] uppercase tracking-[0.18em] text-muted-foreground">2003 — Present</span>
            </div>
            <ol className="relative">
              {experience.map((e, i) => (
                <motion.li
                  key={e.role + e.place}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-80px" }}
                  custom={i}
                  variants={fadeUp}
                  className="grid md:grid-cols-12 gap-4 md:gap-8 py-6 border-t border-foreground/15 hover:bg-foreground/[0.02] transition-colors"
                >
                  <div className="md:col-span-1 font-mono-c text-xs text-muted-foreground pt-1">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="md:col-span-5">
                    <div className="font-display text-xl md:text-2xl leading-tight">{e.role}</div>
                  </div>
                  <div className="md:col-span-4 text-foreground/80 self-center text-sm md:text-base">{e.place}</div>
                  <div className="md:col-span-2 text-sm text-muted-foreground italic self-center md:text-right">
                    {e.note}
                  </div>
                </motion.li>
              ))}
              <li className="border-t border-foreground/15" />
            </ol>
          </div>

          {/* Education */}
          <div className="mt-24">
            <div className="flex items-baseline justify-between mb-10">
              <h3 className="font-display text-2xl md:text-3xl">Education</h3>
              <span className="font-mono-c text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Islamia University of Bahawalpur
              </span>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {education.map((ed) => (
                <div key={ed.deg} className="border border-foreground/15 p-6 bg-card hover:border-gold transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-display text-3xl">{ed.deg}</div>
                      <div className="text-sm text-muted-foreground mt-1">{ed.focus}</div>
                    </div>
                    <GraduationCap className="size-5 text-gold shrink-0 mt-2" />
                  </div>
                  <div className="mt-4 pt-4 border-t border-foreground/10 text-sm text-foreground/75 flex items-center gap-2">
                    <MapPin className="size-3.5" /> {ed.inst}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 03 — PROJECTS ============ */}
      <section id="projects" className="border-t border-foreground/10">
        <div className="container py-24 md:py-32">
          <div className="grid md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-5">
              <span className="font-mono-c text-[11px] uppercase tracking-[0.25em] text-gold">— 03 / Projects</span>
              <h2 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05]">
                Selected <br /><span className="italic">work.</span>
              </h2>
            </div>
            <p className="md:col-span-6 md:col-start-7 text-lg text-muted-foreground leading-relaxed self-end">
              Programmes, curricula and content I've built across schools, academies and online — each focused on one
              outcome: students who actually understand.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((p, i) => (
              <motion.a
                key={p.title}
                href={p.href ?? "#contact"}
                target={p.href ? "_blank" : undefined}
                rel={p.href ? "noopener noreferrer" : undefined}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                custom={i}
                variants={fadeUp}
                className="group relative flex flex-col justify-between border border-foreground/15 bg-card p-8 md:p-10 min-h-[320px] hover:border-foreground transition-colors overflow-hidden"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div className="font-mono-c text-[11px] uppercase tracking-[0.2em] text-gold">{p.tag}</div>
                    <h3 className="mt-3 font-display text-3xl md:text-4xl leading-tight">{p.title}</h3>
                  </div>
                  <div className="size-12 grid place-items-center border border-foreground/20 group-hover:bg-gold group-hover:text-background group-hover:border-gold transition-colors shrink-0">
                    <p.icon className="size-5" />
                  </div>
                </div>

                <p className="mt-6 text-foreground/75 leading-relaxed">{p.desc}</p>

                <div className="mt-8 pt-6 border-t border-foreground/10 flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex flex-wrap gap-2">
                    {p.meta.map((m) => (
                      <span
                        key={m}
                        className="font-mono-c text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 border border-foreground/15 text-muted-foreground"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                    {p.cta}
                    <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 04 — SKILLS ============ */}
      <section id="skills" className="border-t border-foreground/10 bg-paper-deep/40">
        <div className="container py-24 md:py-32">
          <div className="grid md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-5">
              <span className="font-mono-c text-[11px] uppercase tracking-[0.25em] text-gold">— 04 / Skills</span>
              <h2 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05]">
                What I <span className="italic">teach</span>, <br /> and how.
              </h2>
            </div>
            <p className="md:col-span-6 md:col-start-7 text-lg text-muted-foreground leading-relaxed self-end">
              A toolkit built over twenty years — across boards, syllabi, and very different students.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
            {skillsCore.map((s, i) => (
              <motion.div
                key={s.label}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
              >
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <s.icon className="size-4 text-gold" />
                    <span className="font-display text-xl">{s.label}</span>
                  </div>
                  <span className="font-mono-c text-xs text-muted-foreground">{s.level}%</span>
                </div>
                <div className="h-px bg-foreground/15 relative overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                    className="absolute inset-y-0 left-0 bg-gold h-[2px] -translate-y-[0.5px]"
                  />
                </div>
                <div className="mt-2 text-xs text-muted-foreground">{s.note}</div>
              </motion.div>
            ))}
          </div>

          {/* Chip groups */}
          <div className="mt-20 grid md:grid-cols-3 gap-10">
            <div>
              <div className="font-mono-c text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-4 flex items-center gap-2">
                <School className="size-3.5 text-gold" /> Curricula
              </div>
              <div className="flex flex-wrap gap-2">
                {curricula.map((c) => (
                  <span key={c} className="font-mono-c text-[11px] uppercase tracking-[0.18em] px-3 py-1.5 border border-foreground/20 text-foreground/80">
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="font-mono-c text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-4 flex items-center gap-2">
                <Users className="size-3.5 text-gold" /> Teaching modes
              </div>
              <div className="flex flex-wrap gap-2">
                {teachingModes.map((t) => (
                  <span key={t} className="font-mono-c text-[11px] uppercase tracking-[0.18em] px-3 py-1.5 border border-foreground/20 text-foreground/80">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="font-mono-c text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-4 flex items-center gap-2">
                <LanguagesIcon className="size-3.5 text-gold" /> Languages
              </div>
              <ul className="space-y-2">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-baseline justify-between gap-3 border-b border-foreground/10 pb-2">
                    <span className="font-display italic text-xl text-foreground/85">
                      {l.name}<span className="text-gold">.</span>
                    </span>
                    <span className="font-mono-c text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {l.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 05 — CONTACT ============ */}
      <section id="contact" className="border-t border-foreground/10 bg-ink text-paper">
        <div className="container py-24 md:py-36">
          <span className="font-mono-c text-[11px] uppercase tracking-[0.25em] text-gold">— 05 / Contact</span>
          <h2 className="mt-6 font-display text-5xl md:text-8xl leading-[0.95] text-balance">
            Let's help your <br /> <span className="italic text-gold">student</span> succeed.
          </h2>

          <p className="mt-8 max-w-xl text-paper/70 text-lg leading-relaxed">
            Available for online and in-person tutoring across SSC, HSSC, O Level and A Level Mathematics & Computer
            Science. Send a note — I usually reply within a day.
          </p>

          <div className="mt-16 grid md:grid-cols-3 gap-5">
            <a
              href="mailto:ndmahsan@gmail.com"
              className="group border border-paper/20 p-8 hover:border-gold transition-colors"
            >
              <Mail className="size-5 text-gold" />
              <div className="font-mono-c text-[11px] uppercase tracking-[0.18em] text-paper/60 mt-6">Email</div>
              <div className="font-display text-2xl mt-2 break-all">ndmahsan@gmail.com</div>
            </a>
            <a
              href="tel:+923009623321"
              className="group border border-paper/20 p-8 hover:border-gold transition-colors"
            >
              <Phone className="size-5 text-gold" />
              <div className="font-mono-c text-[11px] uppercase tracking-[0.18em] text-paper/60 mt-6">Phone</div>
              <div className="font-display text-2xl mt-2">0300 — 9623321</div>
            </a>
            <a
              href="https://pk.linkedin.com/in/mohammadnadeemahsan"
              target="_blank"
              rel="noreferrer"
              className="group border border-paper/20 p-8 hover:border-gold transition-colors"
            >
              <Linkedin className="size-5 text-gold" />
              <div className="font-mono-c text-[11px] uppercase tracking-[0.18em] text-paper/60 mt-6">LinkedIn</div>
              <div className="font-display text-2xl mt-2">mohammadnadeemahsan</div>
            </a>
          </div>

          <div className="mt-10">
            <a
              href="https://www.youtube.com/@BloomOnlineAcademy"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 text-paper/80 hover:text-gold transition-colors group"
            >
              <Youtube className="size-5" />
              <span className="font-mono-c text-[11px] uppercase tracking-[0.2em]">@BloomOnlineAcademy</span>
              <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <div className="mt-24 pt-8 border-t border-paper/15 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-paper/60">
            <div className="font-mono-c text-[11px] uppercase tracking-[0.2em]">
              © {new Date().getFullYear()} Muhammad Nadeem Ahsan
            </div>
            <div className="flex items-center gap-2 font-mono-c text-[11px] uppercase tracking-[0.2em]">
              <Calendar className="size-3.5" /> Available for tutoring
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;