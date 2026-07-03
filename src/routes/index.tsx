import { createFileRoute } from "@tanstack/react-router";
import {
  Linkedin,
  Mail,
  MapPin,
  ArrowRight,
  Cpu,
  Cloud,
  Terminal,
  Bot,
  Database,
  Workflow,
  Shield,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harshal Wagh — Software Developer | Automation, AI & Cloud" },
      {
        name: "description",
        content:
          "Portfolio of Harshal Wagh — Software Developer at Amdocs specializing in automation, AI, Python, Linux and AWS for large-scale telecom platforms.",
      },
      { property: "og:title", content: "Harshal Wagh — Software Developer" },
      {
        property: "og:description",
        content:
          "Automation, AI, Python & Cloud engineering for telecom-scale platforms.",
      },
    ],
  }),
  component: Portfolio,
});

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const STATS = [
  { value: "3.5+", label: "Years at Amdocs" },
  { value: "99.95%", label: "Billing Accuracy" },
  { value: "98%", label: "Debug Effort Cut" },
  { value: "3", label: "Excellence Awards" },
];

const EXPERIENCE = [
  {
    company: "Amdocs · Pune",
    role: "Software Developer",
    period: "May 2022 — Present",
    focus: "Amdocs Billing Product (ABP) — U.S. Telecom",
    bullets: [
      "Drove quality engineering, system validation and automation for a Tier-1 U.S. telecom billing platform, sustaining 99.95% billing accuracy in production.",
      "Designed an Intelligent Incident Triage platform using local LLMs (LangChain, Llama 3.2, Ollama, ChromaDB) with Selenium/Playwright orchestration to automate ticket ingestion, log analysis and DB queries — reducing MTTR.",
      "Engineered self-healing reliability frameworks for Linux daemons, batch jobs and health checks, cutting manual debugging effort by up to 98%.",
      "Built high-performance Shell automation to migrate billing offers for millions of users with pre/post-migration safeguards ensuring 100% data integrity.",
      "Configured ELK-based anomaly detection (Filebeat, Regex, JS) and Grafana dashboards to lift observability and enable proactive issue detection.",
      "Led deep RCA across pre-prod and production, partnering with dev teams on preventive fixes and hotfix validation from pre-prod through production.",
    ],
    stack: [
      "Python",
      "Shell",
      "SQL",
      "LangChain",
      "Llama 3.2",
      "Playwright",
      "ELK",
      "Grafana",
      "Linux",
      "AWS",
      "Jenkins",
    ],
  },
];

const SKILLS = [
  {
    title: "Automation & Reliability",
    icon: Workflow,
    tint: "mint",
    desc: "Self-healing frameworks, system validation and release readiness at telecom scale.",
    items: [
      { name: "Python & Shell Automation", note: "Validation, correction and migration frameworks" },
      { name: "Self-Healing Systems", note: "Linux daemons, batch jobs, auto-recovery" },
      { name: "Release Validation", note: "Regression, E2E, hotfix, pre-prod → prod" },
    ],
  },
  {
    title: "AI & Intelligent Ops",
    icon: Bot,
    tint: "sky",
    desc: "Local-LLM tooling that shrinks MTTR and automates triage across the stack.",
    items: [
      { name: "LangChain + Llama 3.2", note: "Local LLMs via Ollama, RAG with ChromaDB" },
      { name: "MCP Server", note: "Tool orchestration for agents and copilots" },
      { name: "Selenium & Playwright", note: "Browser automation for ticket & log workflows" },
    ],
  },
  {
    title: "Observability & Cloud",
    icon: Cloud,
    tint: "gold",
    desc: "AWS-certified with hands-on ELK, Grafana and production-grade Linux ops.",
    items: [
      { name: "ELK Stack", note: "Elasticsearch, Logstash, Kibana, Filebeat" },
      { name: "Grafana & Monitoring", note: "Anomaly detection, alerting, dashboards" },
      { name: "AWS (CCP)", note: "EC2, S3, VPC fundamentals & cost management" },
    ],
  },
  {
    title: "Backend, Data & Ops",
    icon: Database,
    tint: "mint",
    desc: "Billing workflows, storage & file systems, and CI/CD for enterprise delivery.",
    items: [
      { name: "SQL & PL/SQL", note: "Data reconciliation, defect analysis, reporting" },
      { name: "Storage & File Systems", note: "Linux FS, NFS/SMB, high-volume batch envs" },
      { name: "GitLab CI/CD & Jenkins", note: "Maven builds, pipelines, artifact promotion" },
    ],
  },
];

const PROJECTS = [
  {
    title: "Intelligent Incident Triage Platform",
    tag: "AI · Internal Tool",
    stack: "LangChain · Llama 3.2 · Ollama · ChromaDB · Playwright",
    desc: "Local-LLM agent that ingests tickets, runs diagnostics, queries logs and DBs, and drafts RCA — cutting MTTR on production incidents.",
    accent: "from-[oklch(0.78_0.14_230)] to-[oklch(0.6_0.2_280)]",
  },
  {
    title: "Self-Healing Reliability Framework",
    tag: "Automation",
    stack: "Python · Shell · Linux · systemd",
    desc: "Health-check + auto-remediation framework for Linux daemons and batch jobs, reducing manual debugging effort by up to 98%.",
    accent: "from-[oklch(0.85_0.15_175)] to-[oklch(0.78_0.14_230)]",
  },
  {
    title: "Billing Validation & Correction Suite",
    tag: "Quality Engineering",
    stack: "Python · Shell · SQL",
    desc: "Automation-driven validation and correction frameworks that detect processing defects and data inconsistencies — sustaining 99.95% billing accuracy.",
    accent: "from-[oklch(0.85_0.15_85)] to-[oklch(0.75_0.18_40)]",
  },
  {
    title: "Large-Scale Offer Migration Engine",
    tag: "Shell Automation",
    stack: "Shell · SQL · Linux",
    desc: "High-performance Shell automation migrating billing offers for millions of users, with pre/post safeguards guaranteeing 100% data integrity.",
    accent: "from-[oklch(0.85_0.15_175)] to-[oklch(0.85_0.15_85)]",
  },
  {
    title: "ELK Anomaly Detection & Alerting",
    tag: "Observability",
    stack: "Elasticsearch · Logstash · Kibana · Filebeat",
    desc: "Regex + JavaScript pipelines on the ELK stack that surface anomalies in real time and route actionable alerts to on-call teams.",
    accent: "from-[oklch(0.6_0.2_280)] to-[oklch(0.78_0.14_230)]",
  },
  {
    title: "Release Readiness & RCA Tooling",
    tag: "Platform",
    stack: "Python · SQL · Jira · Grafana",
    desc: "Internal tooling that aggregates defect lifecycle, RCA findings and environment health so release managers can green-light deployments faster.",
    accent: "from-[oklch(0.75_0.18_40)] to-[oklch(0.6_0.2_320)]",
  },
];

const EDUCATION = [
  {
    title: "MBA, Finance",
    org: "YCMOU, Maharashtra",
    meta: "2023 · 73.23%",
  },
  {
    title: "PG Diploma in Advanced Computing (CDAC)",
    org: "IACSD, Pune",
    meta: "2022 · 84.09%",
  },
  {
    title: "B.E. Computer Science",
    org: "MIT College of Engineering, Pune",
    meta: "2019 · Distinction",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    org: "Amazon Web Services",
    meta: "EC2 · S3 · VPC · Security & cost management",
  },
  {
    title: "RedHat Linux Admin (Training)",
    org: "Filesystems · ACLs · NFS / SMB",
    meta: "Enterprise Linux administration",
  },
  {
    title: "CCNA v3 Training",
    org: "Networking Fundamentals",
    meta: "Routing · Switching · TCP/IP · VLANs",
  },
];

const AWARDS = [
  {
    title: "Project Excellence Award",
    desc: "Achieved 99.95% billing accuracy through automation and proactive error handling.",
  },
  {
    title: "Automation Champion Award",
    desc: "Implemented AI/ML-based configurations for early detection of system issues.",
  },
  {
    title: "Operational Excellence Award",
    desc: "Integrated internal monitoring to improve anomaly detection and operational efficiency.",
  },
];

function Portfolio() {
  return (
    <div id="home" className="relative min-h-screen">
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Awards />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-lg bg-background/60 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <a href="#home" className="font-mono text-sm tracking-tight">
          <span className="text-gradient font-semibold">HW</span>
          <span className="text-muted-foreground">.dev</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="hover:text-foreground transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition"
        >
          Hire me <ArrowRight className="size-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-24 -left-24 size-[420px] rounded-full bg-sky/20 blur-3xl" />
      <div className="absolute top-40 -right-24 size-[500px] rounded-full bg-mint/20 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-muted-foreground">
            <span className="size-1.5 rounded-full bg-mint animate-pulse" />
            Software Developer · Amdocs
          </div>
          <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
            Automation, <span className="text-gradient">AI</span> and cloud for
            telecom-scale platforms.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            I'm Harshal Wagh — a Software Developer at Amdocs with 3.5+ years
            driving quality engineering, system validation and automation for
            the Amdocs Billing Product supporting a major U.S. telecom
            provider, sustaining 99.95% billing accuracy in production.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold bg-gradient-to-r from-mint to-sky text-primary-foreground shadow-[var(--shadow-glow)] hover:opacity-90 transition"
            >
              View Projects <ArrowRight className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold border border-border text-foreground hover:bg-secondary transition"
            >
              <Mail className="size-4" /> Get in touch
            </a>
          </div>
          <div className="mt-8 flex items-center gap-4 text-muted-foreground">
            <a href="https://www.linkedin.com/in/harshal-wagh/" target="_blank" rel="noreferrer" className="hover:text-foreground transition"><Linkedin className="size-5" /></a>
            <a href="mailto:harshalwagh530@gmail.com" className="hover:text-foreground transition"><Mail className="size-5" /></a>
            <span className="flex items-center gap-1.5 text-xs font-mono ml-2"><MapPin className="size-3.5" /> Pune, India</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-sky/30 via-transparent to-mint/30 blur-2xl" />
          <div className="relative glass-card rounded-[2rem] p-6 md:p-8">
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-secondary via-card to-background border border-border flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[var(--gradient-glow)]" />
              <div className="relative text-center">
                <div className="mx-auto size-32 rounded-full bg-gradient-to-br from-mint to-sky flex items-center justify-center text-4xl font-bold font-display text-primary-foreground shadow-[var(--shadow-glow)]">
                  HW
                </div>
                <div className="mt-6 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">Harshal Wagh</div>
                <div className="mt-2 text-lg font-semibold">Software Developer</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-2xl border border-border bg-background/50 p-4">
                  <div className="text-2xl font-bold text-gold font-display">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="max-w-3xl">
      <div className="font-mono text-xs uppercase tracking-[0.3em] text-mint">{eyebrow}</div>
      <h2 className="mt-3 text-4xl md:text-5xl font-bold">{title}</h2>
      {desc && <p className="mt-4 text-muted-foreground text-lg">{desc}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader eyebrow="About" title="Production-minded, automation-first." />
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 glass-card rounded-3xl p-8">
          <p className="text-lg text-foreground/90 leading-relaxed">
            I build and safeguard the systems that keep enterprise telecom
            billing running. My day-to-day blends Python, Shell and SQL
            automation with Linux systems work, self-healing frameworks and
            deep RCA — with a strong bias toward observability, repeatable
            releases and reducing manual toil.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            At Amdocs I own validation and correction frameworks for the
            Amdocs Billing Product and lead AI-assisted tooling — including a
            local-LLM Incident Triage platform built on LangChain, Llama 3.2
            and Playwright — that helps engineers resolve production incidents
            faster.
          </p>
        </div>
        <div className="grid gap-4">
          {[
            { icon: Sparkles, label: "Automation-first mindset" },
            { icon: Shield, label: "Production reliability" },
            { icon: Terminal, label: "Linux & tooling craft" },
            { icon: Cpu, label: "AI-augmented engineering" },
          ].map((v) => (
            <div key={v.label} className="glass-card rounded-2xl p-5 flex items-center gap-4">
              <div className="size-10 rounded-xl bg-gradient-to-br from-mint to-sky flex items-center justify-center text-primary-foreground">
                <v.icon className="size-5" />
              </div>
              <div className="font-medium">{v.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader
        eyebrow="Experience"
        title="Where I've created impact"
        desc="3.5+ years at Amdocs delivering automation, AI tooling and quality engineering for the Amdocs Billing Product supporting a major U.S. telecom provider."
      />
      <ol className="mt-12 relative border-l border-border/60 ml-3 space-y-10">
        {EXPERIENCE.map((exp, i) => (
          <li key={i} className="pl-8 relative">
            <span className="absolute -left-[13px] top-2 size-6 rounded-full bg-gradient-to-br from-mint to-sky flex items-center justify-center text-primary-foreground text-xs font-bold shadow-[var(--shadow-glow)]">
              {i + 1}
            </span>
            <div className="glass-card rounded-3xl p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{exp.period}</div>
                <div className="font-mono text-xs text-mint">{exp.focus}</div>
              </div>
              <h3 className="mt-3 text-2xl font-bold">{exp.role}</h3>
              <div className="text-muted-foreground">{exp.company}</div>
              <ul className="mt-5 space-y-2 text-foreground/90">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 size-1.5 rounded-full bg-mint flex-shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {exp.stack.map((s) => (
                  <span key={s} className="text-xs font-mono px-3 py-1 rounded-full border border-border bg-background/50 text-muted-foreground">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader
        eyebrow="Skills"
        title="Interactive map of what I work with"
        desc="A layered stack across automation, AI, cloud and backend engineering."
      />
      <div className="mt-12 grid md:grid-cols-2 gap-6">
        {SKILLS.map((s) => (
          <div key={s.title} className="glass-card rounded-3xl p-8 group hover:border-mint/60 transition">
            <div className={`size-12 rounded-2xl flex items-center justify-center text-primary-foreground bg-gradient-to-br ${
              s.tint === "mint" ? "from-mint to-sky" : s.tint === "sky" ? "from-sky to-[oklch(0.6_0.2_280)]" : "from-gold to-[oklch(0.75_0.18_40)]"
            }`}>
              <s.icon className="size-6" />
            </div>
            <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
            <p className="mt-2 text-muted-foreground text-sm">{s.desc}</p>
            <div className="mt-5 space-y-3">
              {s.items.map((it) => (
                <div key={it.name} className="rounded-2xl border border-border bg-background/40 px-4 py-3">
                  <div className="font-semibold text-sm">{it.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{it.note}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader
        eyebrow="Projects"
        title="Selected work at Amdocs"
        desc="A mix of AI-assisted operations tooling, self-healing automation and billing-scale reliability engineering."
      />
      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p) => (
          <article key={p.title} className="glass-card rounded-3xl overflow-hidden group hover:-translate-y-1 transition">
            <div className={`h-40 bg-gradient-to-br ${p.accent} relative`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_60%)]" />
              <div className="absolute top-4 left-4 font-mono text-xs uppercase tracking-widest bg-background/60 backdrop-blur px-3 py-1 rounded-full">
                {p.tag}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold">{p.title}</h3>
              <div className="mt-1 font-mono text-xs text-mint">{p.stack}</div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Awards() {
  return (
    <section id="awards" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader
        eyebrow="Recognition"
        title="Awards & recognition at Amdocs"
        desc="Recognized for automation, AI/ML enablement and operational excellence."
      />
      <div className="mt-12 grid md:grid-cols-3 gap-6">
        {AWARDS.map((a) => (
          <div key={a.title} className="glass-card rounded-3xl p-6">
            <div className="size-10 rounded-xl bg-gradient-to-br from-gold to-[oklch(0.75_0.18_40)] flex items-center justify-center text-primary-foreground">
              <Sparkles className="size-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold">{a.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader eyebrow="Education & Certifications" title="Foundations & credentials" />
      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EDUCATION.map((e) => (
          <div key={e.title} className="glass-card rounded-3xl p-6">
            <div className="font-mono text-xs uppercase tracking-widest text-mint">Credential</div>
            <h3 className="mt-3 text-lg font-bold">{e.title}</h3>
            <div className="text-muted-foreground text-sm mt-1">{e.org}</div>
            <div className="text-xs text-muted-foreground mt-3 font-mono">{e.meta}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
      <div className="relative overflow-hidden rounded-[2.5rem] glass-card p-10 md:p-16 text-center">
        <div className="absolute inset-0 bg-[var(--gradient-glow)] opacity-70" />
        <div className="relative">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-mint">Let's build together</div>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold max-w-3xl mx-auto">
            Open to <span className="text-gradient">automation, AI & reliability</span> roles that ship real impact.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            If you're building reliable platforms, automating away toil or bringing AI into engineering workflows — I'd love to talk.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="mailto:harshalwagh530@gmail.com" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold bg-gradient-to-r from-mint to-sky text-primary-foreground shadow-[var(--shadow-glow)] hover:opacity-90 transition">
              <Mail className="size-4" /> harshalwagh530@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/harshal-wagh/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold border border-border hover:bg-secondary transition">
              <Linkedin className="size-4" /> Connect on LinkedIn
            </a>
            <a href="tel:+919405182139" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold border border-border hover:bg-secondary transition">
              <Terminal className="size-4" /> +91 94051 82139
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 mt-12">
      <div className="mx-auto max-w-7xl px-6 py-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="font-mono">© {new Date().getFullYear()} Harshal Wagh · Pune, India</div>
        <div className="flex items-center gap-5">
          <a href="#home" className="hover:text-foreground">Back to top</a>
          <a href="https://www.linkedin.com/in/harshal-wagh/" target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a>
          <a href="mailto:harshalwagh530@gmail.com" className="hover:text-foreground">Email</a>
        </div>
      </div>
    </footer>
  );
}
