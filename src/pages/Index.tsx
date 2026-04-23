import { motion, type Variants } from "framer-motion";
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
} from "lucide-react";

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

const skills = [
  { label: "Mathematics & CS Teaching", icon: BookOpen },
  { label: "Online Teaching", icon: Users },
  { label: "Lesson Planning", icon: Sparkles },
  { label: "Student Assessment", icon: Code2 },
];

const education = [
  { deg: "MCS", inst: "Islamia University of Bahawalpur", focus: "Master of Computer Science" },
  { deg: "B.Ed.", inst: "Islamia University of Bahawalpur", focus: "Bachelor of Education" },
  { deg: "B.Sc.", inst: "Islamia University of Bahawalpur", focus: "Mathematics & Computer Science" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.05, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] },
  }),
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground paper-grain selection:bg-gold/30">
      {/* Top bar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border/60">
        <div className="container flex items-center justify-between h-16">
          <a href="#top" className="font-display text-xl tracking-tight">
            M<span className="text-gold">·</span>N<span className="text-gold">·</span>Ahsan
          </a>
          <nav className="hidden md:flex gap-8 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#experience" className="hover:text-foreground transition-colors">Experience</a>
            <a href="#education" className="hover:text-foreground transition-colors">Education</a>
            <a href="#youtube" className="hover:text-foreground transition-colors">YouTube</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </nav>
          <a
            href="#contact"
            className="text-xs font-mono-c uppercase tracking-[0.18em] border border-foreground/80 px-3 py-2 hover:bg-foreground hover:text-background transition-colors"
          >
            Get in touch
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="container pt-20 pb-28 md:pt-32 md:pb-40">
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="flex items-center gap-3 mb-8">
            <span className="h-px w-10 bg-foreground/60" />
            <span className="font-mono-c text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Educator · Lahore, Pakistan · Est. 2003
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
              href="https://www.youtube.com/@BloomOnlineAcademy"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-foreground/30 hover:border-foreground transition-colors"
            >
              <Youtube className="size-4 text-gold" />
              Bloom Online Academy
            </a>
          </motion.div>

          {/* Stat strip */}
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

        {/* Decorative serif glyph */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -bottom-20 md:-right-24 md:-bottom-40 font-display italic text-[20rem] md:text-[32rem] leading-none text-foreground/[0.04] select-none"
        >
          ƒ(x)
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-foreground/10 bg-paper-deep/40">
        <div className="container py-24 md:py-32 grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <span className="font-mono-c text-[11px] uppercase tracking-[0.25em] text-gold">— 01 / About</span>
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
            <div className="pt-4 flex flex-wrap gap-2">
              {["SSC", "HSSC", "O Level", "A Level", "Robotics", "Online tutoring"].map((t) => (
                <span
                  key={t}
                  className="font-mono-c text-[11px] uppercase tracking-[0.18em] px-3 py-1.5 border border-foreground/20 text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="border-t border-foreground/10">
        <div className="container py-24 md:py-32">
          <div className="grid md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-4">
              <span className="font-mono-c text-[11px] uppercase tracking-[0.25em] text-gold">— 02 / Experience</span>
              <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">Where I've taught.</h2>
            </div>
            <p className="md:col-span-7 md:col-start-6 text-lg text-muted-foreground leading-relaxed self-end">
              From government colleges to international curricula, in cities across Punjab.
            </p>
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
                className="group grid md:grid-cols-12 gap-4 md:gap-8 py-7 border-t border-foreground/15 hover:bg-foreground/[0.02] transition-colors"
              >
                <div className="md:col-span-1 font-mono-c text-xs text-muted-foreground pt-1">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="md:col-span-5">
                  <div className="font-display text-2xl md:text-3xl leading-tight">{e.role}</div>
                </div>
                <div className="md:col-span-4 text-foreground/80 self-center">{e.place}</div>
                <div className="md:col-span-2 text-sm text-muted-foreground italic self-center md:text-right">
                  {e.note}
                </div>
              </motion.li>
            ))}
            <li className="border-t border-foreground/15" />
          </ol>
        </div>
      </section>

      {/* Skills + Education */}
      <section id="education" className="border-t border-foreground/10 bg-paper-deep/40">
        <div className="container py-24 md:py-32 grid md:grid-cols-2 gap-16">
          <div>
            <span className="font-mono-c text-[11px] uppercase tracking-[0.25em] text-gold">— 03 / Craft</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight mb-10">Skills.</h2>
            <ul className="space-y-5">
              {skills.map((s) => (
                <li key={s.label} className="flex items-start gap-4 group">
                  <span className="mt-1 size-9 grid place-items-center border border-foreground/20 group-hover:border-gold group-hover:text-gold transition-colors">
                    <s.icon className="size-4" />
                  </span>
                  <div>
                    <div className="font-display text-2xl">{s.label}</div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-12">
              <div className="font-mono-c text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3">
                Languages
              </div>
              <div className="flex gap-3 flex-wrap">
                {["Urdu", "English", "Punjabi"].map((l) => (
                  <span key={l} className="font-display italic text-2xl text-foreground/80">
                    {l}
                    <span className="text-gold">.</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <span className="font-mono-c text-[11px] uppercase tracking-[0.25em] text-gold">— 04 / Education</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight mb-10">Studied at.</h2>
            <div className="space-y-4">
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

      {/* YouTube */}
      <section id="youtube" className="border-t border-foreground/10">
        <div className="container py-24 md:py-32">
          <div className="grid md:grid-cols-12 gap-12 items-end mb-12">
            <div className="md:col-span-7">
              <span className="font-mono-c text-[11px] uppercase tracking-[0.25em] text-gold">— 05 / Beyond the classroom</span>
              <h2 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05]">
                Bloom Online <br /><span className="italic">Academy.</span>
              </h2>
            </div>
            <p className="md:col-span-5 text-lg text-muted-foreground leading-relaxed">
              An educational YouTube channel where I share lessons, problem walk-throughs, and study guides for
              students preparing for board and Cambridge examinations.
            </p>
          </div>

          <a
            href="https://www.youtube.com/@BloomOnlineAcademy"
            target="_blank"
            rel="noreferrer"
            className="group block relative overflow-hidden border border-foreground/15 bg-gradient-to-br from-card to-paper-deep hover:from-foreground hover:to-ink transition-colors"
          >
            <div className="p-10 md:p-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="size-16 md:size-20 grid place-items-center bg-gold text-background">
                  <Youtube className="size-8 md:size-10" />
                </div>
                <div>
                  <div className="font-mono-c text-xs uppercase tracking-[0.2em] text-muted-foreground group-hover:text-background/60 transition-colors">
                    Educational content creator
                  </div>
                  <div className="font-display text-3xl md:text-4xl mt-2 group-hover:text-background transition-colors">
                    @BloomOnlineAcademy
                  </div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 font-mono-c text-sm uppercase tracking-[0.18em] text-foreground group-hover:text-background transition-colors">
                Visit channel
                <ArrowUpRight className="size-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-foreground/10 bg-ink text-paper">
        <div className="container py-24 md:py-36">
          <span className="font-mono-c text-[11px] uppercase tracking-[0.25em] text-gold">— 06 / Get in touch</span>
          <h2 className="mt-6 font-display text-5xl md:text-8xl leading-[0.95] text-balance">
            Let's help your <br /> <span className="italic text-gold">student</span> succeed.
          </h2>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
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