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
  MessageCircle,
  Search,
} from "lucide-react";
import { FuturisticBackground } from "@/components/FuturisticBackground";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth-scroll behaviour for anchor links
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
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 scroll-smooth overflow-x-hidden font-sans">
      <FloatingWhatsApp />
      
      {/* ============ NAV ============ */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/90 backdrop-blur-md h-16 shadow-md" : "h-24 bg-transparent"
        }`}
      >
        <div className="container h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`size-10 rounded-full flex items-center justify-center backdrop-blur-sm border transition-colors ${
              scrolled ? "bg-blue-600 border-blue-600" : "bg-white/10 border-white/20"
            }`}>
               <span className="text-white font-bold text-xl">B</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-bold tracking-wider leading-none text-lg transition-colors ${
                scrolled ? "text-slate-900" : "text-white"
              }`}>BLOOM</span>
              <span className={`text-[9px] tracking-[0.2em] transition-colors ${
                scrolled ? "text-slate-500" : "text-white/80"
              }`}>ONLINE ACADEMY</span>
            </div>
          </div>
          
          <nav className="hidden lg:flex items-center gap-8 text-[11px] font-bold tracking-[0.15em] uppercase">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.id} 
                href={`#${item.id}`} 
                className={`transition-colors hover:text-blue-600 ${
                  scrolled ? "text-slate-600" : "text-white/90"
                }`}
              >
                {item.label}
              </a>
            ))}
            <button className={`transition-colors hover:text-blue-600 ${
              scrolled ? "text-slate-600" : "text-white/90"
            }`}>
              <Search className="size-4" />
            </button>
          </nav>
        </div>
      </header>

      {/* ============ 01 — HOME ============ */}
      <section id="home" className="relative min-h-[95vh] flex flex-col justify-center overflow-hidden pt-24">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/reef.png" 
            alt="Ocean Reef" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container relative z-10 text-white pb-64 md:pb-80">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="w-12 h-1 bg-white mb-8" />
            <h1 className="font-bold text-[clamp(2.5rem,8vw,5rem)] leading-[0.9] tracking-tight uppercase mb-8">
              M.N.Ahsan
            </h1>
            <p className="max-w-2xl text-lg md:text-xl text-white/80 leading-tight font-light tracking-wide">
              A comprehensive framework for excellence in 
              <span className="block mt-3 text-2xl md:text-3xl font-bold uppercase tracking-tighter">
                <span className="text-sky-400">#CS</span> &nbsp; 
                <span className="text-blue-400">#IT</span> &nbsp; 
                <span className="text-cyan-400">#AI</span>
              </span>
            </p>
          </motion.div>
        </div>

        {/* CTA BOXES - Overlapping bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
           <div className="container grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">
              {/* Box 1 - Online Tutoring */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden group shadow-2xl min-h-[280px]"
              >
                <div className="relative z-10">
                  <div className="w-8 h-0.5 bg-slate-900 mb-6" />
                  <h2 className="text-slate-900 font-bold text-2xl md:text-3xl tracking-tight mb-3 uppercase leading-tight">ONLINE <br/> TUTORING</h2>
                  <p className="text-slate-600 text-sm max-w-sm mb-8">
                    A measure of educational excellence across SSC, HSSC, and Cambridge O/A levels.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button className="px-6 py-3 border border-slate-900 text-slate-900 text-[9px] font-bold tracking-[0.2em] hover:bg-slate-900 hover:text-white transition-all uppercase">
                       Book a session
                    </button>
                    <button className="px-6 py-3 border border-slate-900 text-slate-900 text-[9px] font-bold tracking-[0.2em] hover:bg-slate-900 hover:text-white transition-all uppercase">
                       View subjects
                    </button>
                  </div>
                </div>
                {/* Circular graphic element */}
                <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 opacity-[0.03] group-hover:opacity-[0.05] group-hover:scale-110 transition-all duration-1000">
                   <div className="size-64 rounded-full border-[30px] border-blue-600" />
                   <div className="absolute inset-0 size-64 rounded-full border-[2px] border-blue-600 scale-125" />
                </div>
              </motion.div>

              {/* Box 2 - Course Material */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="bg-blue-600 p-8 md:p-12 flex flex-col justify-between relative overflow-hidden group shadow-2xl min-h-[280px]"
              >
                {/* Background Image (Jellyfish) */}
                <img 
                  src="/jellyfish.png" 
                  alt="Jellyfish" 
                  className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-blue-600/60 mix-blend-multiply" />

                <div className="relative z-10 text-white">
                  <div className="w-8 h-0.5 bg-white mb-6" />
                  <h2 className="font-bold text-2xl md:text-3xl tracking-tight mb-3 uppercase leading-tight">COURSE <br/> RESOURCES</h2>
                  <p className="text-white text-sm max-w-sm mb-8">
                    Bloom Online Academy is an assessment tool customized by educators to meet student needs.
                  </p>
                  <button className="px-6 py-3 border border-white text-white text-[9px] font-bold tracking-[0.2em] hover:bg-white hover:text-blue-600 transition-all uppercase">
                    Explore Resources
                  </button>
                </div>
              </motion.div>
           </div>
        </div>
      </section>

      {/* ============ 02 — ABOUT ============ */}
      <section id="about" className="bg-slate-50 pt-32 pb-24 md:pt-48 md:pb-32">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-blue-600 block mb-4">— 02 / About</span>
              <h2 className="font-bold text-4xl md:text-6xl leading-[1.1] text-slate-900 uppercase">A teacher, <br /><span className="text-blue-600">first.</span></h2>
              <div className="mt-12 space-y-8 text-lg leading-relaxed text-slate-600">
                <p>
                  I'm a Mathematics and Computer Science educator based in Lahore. Over two decades I've taught across
                  public colleges, premier private schools, and one-to-one online.
                </p>
                <p>
                  My approach is patient and structured. Strong fundamentals, clear lesson plans, and assessment that
                  actually moves the needle on student performance.
                </p>
              </div>
            </div>
            
            <div className="lg:col-span-6 lg:col-start-7">
               <div className="grid sm:grid-cols-2 gap-8">
                  {[
                    { icon: MapPin, label: "Based in", value: "Lahore, Pakistan" },
                    { icon: Cake, label: "Date of birth", value: "11 Oct 1978" },
                    { icon: School, label: "Alma mater", value: "Islamia Univ. Bahawalpur" },
                    { icon: Youtube, label: "YouTube", value: "@BloomOnlineAcademy" },
                  ].map((f) => (
                    <div key={f.label} className="p-8 bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <f.icon className="size-6 text-blue-600 mb-4" />
                      <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1">{f.label}</div>
                      <div className="text-lg font-bold text-slate-900">{f.value}</div>
                    </div>
                  ))}
               </div>
               
               <div className="mt-12 p-8 bg-blue-600 text-white">
                  <h3 className="font-bold text-xl mb-6 uppercase tracking-wider">Expertise</h3>
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {[
                      "SSC & HSSC Mathematics",
                      "Cambridge O/A Level CS",
                      "Online Tutoring Specialist",
                      "Curriculum Development",
                    ].map((b) => (
                      <li key={b} className="flex items-center gap-3 text-sm font-medium">
                        <CheckCircle2 className="size-4 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
               </div>
            </div>
          </div>

          {/* Experience timeline */}
          <div className="mt-32">
            <div className="flex items-baseline justify-between mb-12 border-b border-slate-200 pb-6">
              <h3 className="font-bold text-2xl md:text-3xl uppercase tracking-tight">Experience</h3>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">2003 — Present</span>
            </div>
            <div className="grid gap-1">
              {experience.map((e, i) => (
                <motion.div
                  key={e.role + e.place}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-80px" }}
                  custom={i}
                  variants={fadeUp}
                  className="grid md:grid-cols-12 gap-6 p-8 bg-white border border-slate-100 hover:border-blue-600 transition-colors group"
                >
                  <div className="md:col-span-1 text-[10px] font-bold text-slate-300 group-hover:text-blue-600 transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="md:col-span-5">
                    <div className="font-bold text-xl text-slate-900 group-hover:text-blue-600 transition-colors">{e.role}</div>
                  </div>
                  <div className="md:col-span-4 text-slate-500 font-medium">{e.place}</div>
                  <div className="md:col-span-2 text-sm text-slate-400 italic md:text-right">
                    {e.note}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 03 — PROJECTS ============ */}
      <section id="projects" className="py-24 md:py-32 bg-blue-600 text-white overflow-hidden relative">
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 mb-20">
            <div className="lg:col-span-6">
              <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/60 block mb-4">— 03 / Projects</span>
              <h2 className="font-bold text-4xl md:text-6xl leading-[1.1] uppercase">Selected <br /><span className="text-white/80 italic">work.</span></h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 self-end">
              <p className="text-lg text-white/90 leading-relaxed">
                Programmes, curricula and content I've built across schools, academies and online — each focused on students who actually understand.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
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
                className="group relative flex flex-col justify-between bg-white/10 border border-white/20 p-10 md:p-12 min-h-[400px] hover:bg-white/20 hover:border-white transition-all"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 mb-4">{p.tag}</div>
                    <h3 className="font-bold text-3xl md:text-4xl leading-tight uppercase text-white transition-colors">{p.title}</h3>
                  </div>
                  <div className="size-14 grid place-items-center bg-white/10 text-white group-hover:bg-white group-hover:text-blue-600 transition-colors shrink-0">
                    <p.icon className="size-6" />
                  </div>
                </div>

                <p className="mt-8 text-white/80 leading-relaxed text-lg">{p.desc}</p>

                <div className="mt-12 pt-8 border-t border-white/20 flex items-center justify-between gap-6 flex-wrap">
                  <div className="flex flex-wrap gap-2">
                    {p.meta.map((m) => (
                      <span key={m} className="text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 bg-white/10 text-white/90">
                        {m}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white">
                    {p.cta}
                    <ArrowUpRight className="size-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
        
        {/* Background Decorative Text */}
        <div className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/4 text-[20rem] font-bold text-white/[0.02] select-none pointer-events-none uppercase">
          CS
        </div>
      </section>

      {/* ============ 04 — SKILLS ============ */}
      <section id="skills" className="py-24 md:py-32 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-16 mb-24">
            <div className="lg:col-span-6">
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-blue-600 block mb-4">— 04 / Skills</span>
              <h2 className="font-bold text-4xl md:text-6xl leading-[1.1] text-slate-900 uppercase">What I teach, <br /><span className="text-blue-600 italic">and how.</span></h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 self-end">
              <p className="text-lg text-slate-600 leading-relaxed">
                A toolkit built over twenty years — across boards, syllabi, and very different students.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-x-20 gap-y-12">
            {skillsCore.map((s, i) => (
              <motion.div
                key={s.label}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="size-10 bg-slate-50 text-blue-600 flex items-center justify-center rounded-lg border border-slate-100">
                      <s.icon className="size-5" />
                    </div>
                    <span className="font-bold text-xl text-slate-900">{s.label}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-400">{s.level}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full bg-blue-600 rounded-full"
                  />
                </div>
                <div className="mt-3 text-sm text-slate-500 font-medium">{s.note}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-32 grid md:grid-cols-3 gap-12 border-t border-slate-100 pt-16">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-8 flex items-center gap-3">
                <School className="size-4 text-blue-600" /> Curricula
              </h4>
              <div className="flex flex-wrap gap-2">
                {curricula.map((c) => (
                  <span key={c} className="text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 border border-slate-200 text-slate-600 hover:border-blue-600 hover:text-blue-600 transition-colors">
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-8 flex items-center gap-3">
                <Users className="size-4 text-blue-600" /> Teaching modes
              </h4>
              <div className="flex flex-wrap gap-2">
                {teachingModes.map((t) => (
                  <span key={t} className="text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 border border-slate-200 text-slate-600 hover:border-blue-600 hover:text-blue-600 transition-colors">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-8 flex items-center gap-3">
                <LanguagesIcon className="size-4 text-blue-600" /> Languages
              </h4>
              <ul className="space-y-4">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-baseline justify-between border-b border-slate-50 pb-2">
                    <span className="font-bold text-lg text-slate-900">{l.name}</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 05 — CONTACT ============ */}
      <section id="contact" className="py-24 md:py-48 bg-blue-600 text-white relative overflow-hidden">
        <div className="container relative z-10 text-center flex flex-col items-center">
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/70 mb-8">— 05 / Contact</span>
          <h2 className="font-bold text-5xl md:text-8xl leading-tight uppercase mb-12 max-w-4xl">
            Let's help your <br /> <span className="text-white/80 italic">student</span> succeed.
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mt-12">
            {[
              { icon: Mail, label: "Email", value: "ndmahsan@gmail.com", href: "mailto:ndmahsan@gmail.com" },
              { icon: Phone, label: "Phone", value: "0313 — 6407931", href: "tel:+923136407931" },
              { icon: Linkedin, label: "LinkedIn", value: "Connect on LinkedIn", href: "https://pk.linkedin.com/in/mohammadnadeemahsan" },
              { icon: MessageCircle, label: "WhatsApp", value: "+92 300 9623321", href: "https://wa.me/923009623321" },
            ].map((c) => (
              <a 
                key={c.label} 
                href={c.href}
                target={c.label !== "Email" && c.label !== "Phone" ? "_blank" : undefined}
                className="group p-10 bg-white/10 border border-white/20 hover:bg-white/20 hover:border-white transition-all flex flex-col items-center"
              >
                <c.icon className="size-8 text-white group-hover:scale-110 transition-transform mb-6" />
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 mb-2">{c.label}</div>
                <div className="font-bold text-sm text-white transition-colors">{c.value}</div>
              </a>
            ))}
          </div>
          
          <div className="mt-20 flex flex-col md:flex-row items-center gap-12 text-white/60 text-sm font-bold uppercase tracking-[0.2em]">
            <a href="https://www.youtube.com/@BloomOnlineAcademy" target="_blank" className="hover:text-white transition-colors flex items-center gap-3">
              <Youtube className="size-5" /> @BloomOnlineAcademy
            </a>
            <div>© {new Date().getFullYear()} Muhammad Nadeem Ahsan</div>
          </div>
        </div>
        
        {/* Abstract Background Elements */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-white/10 to-transparent pointer-events-none" />
      </section>
    </div>
  );
};

export default Index;