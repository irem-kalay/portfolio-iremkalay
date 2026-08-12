import { useState } from 'react'

// Fotoğrafları import ediyoruz
import fotoOrn from './assets/fotoörn.jpg'
import img5613 from './assets/IMG_5613.jpg'
import portfolio from './assets/portfolio.JPG'

const skills = {
  Languages: ['Python', 'C / C++', 'Java (Spring Boot)', 'TypeScript', 'React', 'SQL'],
  'AI / ML': ['Machine Learning', 'RAG Systems', 'Multi-agent LLMs', 'Gemini API', 'Ollama', 'Chroma'],
  Backend: ['Spring Boot', 'Flask', 'Oracle SQL', 'MySQL', 'Supabase', 'REST APIs'],
  Tooling: ['GitHub Copilot', 'Cursor', 'Codex', 'Figma', 'Canva', 'Google Search Console'],
}

const projects = [
  {
    title: 'AI Instructor Assistant',
    tag: 'Graduation Project',
    year: '2025',
    desc: 'Cluster-based student profiling with a multi-agent RAG system using deep embedded clustering. Built in Python with Gemini and Supabase.',
    tech: ['Python', 'RAG', 'Gemini', 'Supabase'],
    img: 'https://images.unsplash.com/photo-1778319301216-d753c8903a72?w=600&h=300&fit=crop&auto=format',
    imgAlt: 'Abstract pink and purple light waves representing AI systems',
  },
  {
    title: 'SoundPuff',
    tag: 'Live App',
    year: '2024',
    desc: 'Social media music platform. Led frontend development, managed task distribution and cross-team communication. Live at soundpuff.netlify.app.',
    tech: ['React', 'Netlify', 'Swagger'],
    link: 'https://soundpuff.netlify.app',
    img: 'https://images.unsplash.com/photo-1689443111130-6e9c7dfd8f9e?w=600&h=300&fit=crop&auto=format',
    imgAlt: 'Dark background with purple geometric design representing the music platform',
  },
  {
    title: 'Local Wikipedia RAG',
    tag: 'Open Source',
    year: '2024',
    desc: 'Simplified GPT assistant built with Ollama and Chroma for local, private knowledge retrieval over Wikipedia data.',
    tech: ['Python', 'Ollama', 'Chroma', 'RAG'],
    img: 'https://images.unsplash.com/photo-1688413708888-8368d1d99a15?w=600&h=300&fit=crop&auto=format',
    imgAlt: 'Purple and black vertical lines representing data retrieval',
  },
  {
    title: 'Multi-Agent Web Crawler',
    tag: 'Research',
    year: '2024',
    desc: 'Orchestrated a multi-agent AI workflow as Tech Lead — a concurrent, thread-safe web crawler and search engine using only the Python standard library.',
    tech: ['Python', 'Concurrency', 'Multi-agent'],
    img: 'https://images.unsplash.com/photo-1689443111130-6e9c7dfd8f9e?w=600&h=300&fit=crop&auto=format',
    imgAlt: 'Abstract dark geometric shapes representing concurrent systems',
  },
  {
    title: 'Turkish RAG Security Research',
    tag: 'Security Research',
    year: '2024',
    desc: 'Computer security project studying retrieval-augmented generation poisoning on Turkish-language AI systems. Published article and open-sourced code.',
    tech: ['Python', 'RAG', 'Security', 'NLP'],
    img: 'https://images.unsplash.com/photo-1778319301216-d753c8903a72?w=600&h=300&fit=crop&auto=format',
    imgAlt: 'Pink and purple abstract waves representing data security research',
  },
  {
    title: 'Video Analysis Tool',
    tag: 'Internship — Enocta',
    year: '2025',
    desc: 'Automated video analysis tool using Python to extract transcripts and generate AI-driven summaries. Processes multiple videos from a single CSV in seconds.',
    tech: ['Python', 'AI', 'Automation'],
    img: 'https://images.unsplash.com/photo-1688413708888-8368d1d99a15?w=600&h=300&fit=crop&auto=format',
    imgAlt: 'Dark abstract pattern representing automated video processing',
  },
]

const experience = [
  {
    role: 'Software Developer Intern',
    company: 'Enocta',
    period: 'Aug 2025',
    bullets: [
      'Built automated video analysis tool to extract transcripts and generate AI-driven summaries',
      'Reduced manual review time significantly — multiple videos processable from a single CSV file',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'Agito',
    period: 'Jun – Jul 2025',
    bullets: [
      'Developed a holiday calendar application with Spring Boot Java and Oracle SQL',
      'Supported multiple countries and community segments (white-collar, blue-collar, student)',
    ],
  },
  {
    role: 'C++ AI Trainer',
    company: 'Outlier (Freelance)',
    period: '2024',
    bullets: ['Trained AI models on C++ code quality, correctness, and idiomatic patterns'],
  },
  {
    role: 'Frontend Lead',
    company: 'SoundPuff (Team Project)',
    period: '2024',
    bullets: [
      'Led frontend development of a social media music platform',
      'Managed task distribution, resources, timelines, and cross-team communication',
    ],
  },
  {
    role: 'IMDB Database Manager',
    company: 'Team Project',
    period: '2024',
    bullets: ['Managed IMDB database with team using MySQL, Python, and Flask'],
  },
  {
    role: 'Web Developer',
    company: 'Panayır Waffle',
    period: '2024',
    bullets: [
      'Published Panayır Waffle\'s website and its website menu',
      'Menu and full site publicly accessible online',
    ],
  },
]

export default function App() {
  const [activeSkillTab, setActiveSkillTab] = useState('Languages')

  return (
    <div style={{ fontFamily: 'DM Sans, system-ui, sans-serif' }} className="min-h-screen bg-[#0b0812] text-[#f2eeff]">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 border-b border-[#2d2040] bg-[#0b0812]/90 backdrop-blur-sm">
        <span style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[#d08aff] text-sm tracking-widest uppercase">
          irem.kalay
        </span>
        <div className="flex gap-8">
          {['Projects', 'Experience', 'Skills', 'Contact'].map(s => (
            <a
              key={s}
              href={`#${s.toLowerCase()}`}
              className="text-[#7c6a9e] hover:text-[#f2eeff] text-sm transition-colors duration-200"
            >
              {s}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-36 pb-0 overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, #c084fc 0%, #f472b6 40%, transparent 70%)' }}
        />

        <div className="relative max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 items-end">
            {/* Left: text */}
            <div>
              <p style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[#d08aff] text-xs tracking-[0.3em] uppercase mb-6">
                Senior Computer Engineer · Istanbul
              </p>
              <h1
                style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 900, lineHeight: 0.92 }}
                className="text-[clamp(3.5rem,9vw,8rem)] text-white mb-10"
              >
                İrem<br />
                <em style={{ fontStyle: 'italic', background: 'linear-gradient(90deg, #d08aff, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Kalay
                </em>
              </h1>
              <p className="text-[#7c6a9e] text-lg max-w-xl leading-relaxed mb-10">
                Pursuing a Master&apos;s in AI at Istanbul Technical University. I build intelligent systems —
                RAG pipelines, multi-agent LLMs, and full-stack applications that bridge machine learning with product.
              </p>
              <div className="flex flex-wrap gap-4 mb-16">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #9b59d4, #d08aff)' }}
                >
                  View Work
                </a>
                <a
                  href="https://github.com/irem-kalay"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#2d2040] text-[#7c6a9e] text-sm hover:border-[#d08aff] hover:text-[#d08aff] transition-all duration-200"
                >
                  github.com/irem-kalay ↗
                </a>
              </div>

              {/* Quick stats strip */}
              <div className="flex flex-wrap gap-8 border-t border-[#2d2040] pt-8">
                {[
                  { n: 'MSc', label: 'Computer Eng.' },
                  { n: '3.14', label: 'GPA / 4.0' },
                  { n: '6+', label: 'Projects' },
                  { n: 'TR·EN·DE', label: 'Languages' },
                ].map(({ n, label }) => (
                  <div key={label}>
                    <p style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 900 }} className="text-2xl text-white">{n}</p>
                    <p style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[10px] tracking-widest text-[#7c6a9e] uppercase mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: photo */}
            <div className="hidden lg:block self-end">
              <div className="relative">
                {/* Glow behind image */}
                <div
                  className="absolute -inset-6 opacity-40 blur-2xl"
                  style={{ background: 'radial-gradient(ellipse, #c084fc 0%, #f472b6 60%, transparent 100%)' }}
                />
                <div className="relative overflow-hidden" style={{ borderRadius: '2px 120px 2px 2px' }}>
                  <img
                    src={portfolio}
                    alt="Professional woman engineer working at computer"
                    className="w-full object-cover"
                    style={{ height: '520px' }}
                  />
                  {/* Gradient overlay at bottom */}
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0b0812 0%, transparent 40%)' }} />
                </div>
                {/* Floating badge */}
                <div
                  className="absolute bottom-8 left-0 -translate-x-6 px-5 py-3 border border-[#2d2040] backdrop-blur-sm"
                  style={{ background: 'rgba(19, 14, 30, 0.9)' }}
                >
                  <p style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[10px] tracking-widest text-[#7c6a9e] uppercase mb-1">Currently</p>
                  <p className="text-white text-sm font-semibold">ITU — AI Research</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About band with second image */}
      <section className="py-24 max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src={fotoOrn}
              alt="Two women collaborating on software at a MacBook"
              className="w-full object-cover"
              style={{ borderRadius: '2px' }}
            />
            <div
              className="absolute inset-0 opacity-30"
              style={{ background: 'linear-gradient(135deg, #9b59d4 0%, transparent 60%)', borderRadius: '2px' }}
            />
          </div>
          <div>
            <p style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[#d08aff] text-[10px] tracking-[0.3em] uppercase mb-6">About</p>
            <h2 style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 700 }} className="text-4xl text-white mb-6 leading-tight">
              Building at the intersection of<br />
              <em style={{ fontStyle: 'italic', color: '#d08aff' }}>intelligence &amp; engineering</em>
            </h2>
            <p className="text-[#7c6a9e] leading-relaxed mb-4">
              I&apos;m a Computer Engineer from Istanbul Technical University, currently deepening my focus on AI with a Master&apos;s degree.
              My technical foundation spans Python, backend development, SQL, and modern AI tooling.
            </p>
            <p className="text-[#7c6a9e] leading-relaxed mb-8">
              I actively use AI-powered tools to improve development efficiency and stay on the cutting edge.
              I&apos;m knowledgable of OOMD and looking to combine my technical background with product strategy.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Python', 'Machine Learning', 'RAG Systems', 'Backend Dev', 'OOMD'].map(tag => (
                <span
                  key={tag}
                  className="px-4 py-2 text-xs border border-[#2d2040] text-[#d08aff]"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        <div className="flex items-baseline gap-6 mb-16">
          <h2 style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 700 }} className="text-5xl text-white">
            Projects
          </h2>
          <span style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[#7c6a9e] text-xs tracking-widest">
            0{projects.length} SELECTED
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden border border-[#2d2040] hover:border-[#d08aff]/40 transition-all duration-300"
              style={{ background: '#130e1e' }}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-36 bg-[#1a1228]">
                <img
                  src={p.img}
                  alt={p.imgAlt}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, #130e1e 100%)' }} />
                <span
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                  className="absolute top-3 left-4 text-[10px] tracking-widest uppercase text-[#d08aff]"
                >
                  {p.tag}
                </span>
                <span
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                  className="absolute top-3 right-4 text-[10px] text-[#2d2040]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-3 flex-1">
                <h3 style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 700 }} className="text-xl text-white leading-tight">
                  {p.title}
                </h3>
                <p className="text-[#7c6a9e] text-sm leading-relaxed flex-1">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {p.tech.map(t => (
                    <span
                      key={t}
                      style={{ fontFamily: 'JetBrains Mono, monospace' }}
                      className="text-[10px] px-2 py-1 border border-[#2d2040] text-[#7c6a9e] group-hover:border-[#d08aff]/20 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#f472b6] text-xs hover:underline mt-1 self-start"
                  >
                    Live ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-24 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        {/* Section image accent */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-16 items-start">
          <div className="flex-1">
            <div className="flex items-baseline gap-6 mb-16">
              <h2 style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 700 }} className="text-5xl text-white">
                Experience
              </h2>
            </div>
            <div className="flex flex-col divide-y divide-[#2d2040]">
              {experience.map((e) => (
                <div
                  key={e.role + e.company}
                  className="py-10 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 md:gap-12 group hover:bg-[#130e1e]/60 px-3 -mx-3 transition-colors duration-200 rounded-sm"
                >
                  <div>
                    <p style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[#d08aff] text-[10px] tracking-widest uppercase mb-2">
                      {e.period}
                    </p>
                    <h3 className="text-white font-semibold text-lg leading-snug">{e.role}</h3>
                    <p className="text-[#7c6a9e] text-sm mt-1">{e.company}</p>
                  </div>
                  <ul className="flex flex-col gap-2 pt-1">
                    {e.bullets.map((b) => (
                      <li key={b} className="text-[#7c6a9e] text-sm leading-relaxed flex gap-3">
                        <span className="text-[#f472b6] mt-1 shrink-0">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Side image */}
          <div className="hidden lg:block sticky top-28">
            <div className="relative overflow-hidden" style={{ borderRadius: '80px 2px 80px 2px' }}>
              <img
                src={img5613}
                alt="Woman software engineer working on laptop"
                className="w-full object-cover"
                style={{ height: '480px' }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, rgba(208,138,255,0.25) 0%, transparent 60%)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        <div className="flex items-baseline gap-6 mb-16">
          <h2 style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 700 }} className="text-5xl text-white">
            Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-12">
          <div className="flex lg:flex-col gap-px">
            {Object.keys(skills).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveSkillTab(tab)}
                className={`px-5 py-4 text-left text-sm transition-all duration-200 border-b lg:border-b-0 lg:border-l-2 ${
                  activeSkillTab === tab
                    ? 'border-[#d08aff] text-white bg-[#1a1228]'
                    : 'border-[#2d2040] text-[#7c6a9e] hover:text-white hover:border-[#d08aff]/30'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 content-start">
            {(skills as Record<string, string[]>)[activeSkillTab].map(skill => (
              <span
                key={skill}
                className="px-5 py-3 border border-[#2d2040] text-[#f2eeff] text-sm hover:border-[#d08aff] hover:text-[#d08aff] hover:bg-[#d08aff]/5 transition-all duration-200 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Certs */}
        <div className="mt-20">
          <p style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[#7c6a9e] text-[10px] tracking-widest uppercase mb-8">
            Certificates & Training
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Autonomous Driving Tech — Milli Teknoloji Akademisi',
              'Digital Marketing & Entrepreneurship — GEN Academy',
              'Data Structures — Udemy',
              '100 Days of Python — Udemy',
              'Database Systems',
              'OOP — Udemy',
            ].map(cert => (
              <div key={cert} className="flex items-start gap-3 px-5 py-4 border border-[#2d2040] bg-[#130e1e]">
                <span className="text-[#f472b6] text-xs mt-0.5 shrink-0">✦</span>
                <span className="text-[#7c6a9e] text-sm leading-snug">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-12 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: '#2d2040' }}>
          {[
            { period: '2026 – Present', degree: "Master's Degree", field: 'Computer Engineering', school: 'Istanbul Technical University' },
            { period: '2022 – 2026', degree: "Bachelor's Degree", field: 'Computer & Informatics', school: 'Istanbul Technical University · GPA 3.14/4' },
            { period: '2017 – 2022', degree: 'Preparatory High School', field: 'English & German Languages', school: 'Hüseyin Avni Sözen Anatolian Highschool · 96.63/100' },
          ].map(edu => (
            <div key={edu.period} className="bg-[#130e1e] px-8 py-10">
              <p style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[#d08aff] text-[10px] tracking-widest uppercase mb-3">{edu.period}</p>
              <h3 style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 700 }} className="text-xl text-white mb-1">{edu.degree}</h3>
              <p className="text-[#f2eeff] text-sm mb-3">{edu.field}</p>
              <p className="text-[#7c6a9e] text-xs leading-relaxed">{edu.school}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        <div className="relative overflow-hidden border border-[#2d2040] p-12 md:p-20">
          {/* Background image with overlay */}
          <img
            src={portfolio}
            alt=""
            aria-hidden
            className="absolute inset-0 w-full h-full object-cover opacity-10"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, #0b0812 0%, rgba(11,8,18,0.85) 100%)' }}
          />

          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-12">
            <div>
              <p style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[#d08aff] text-[10px] tracking-widest uppercase mb-4">Get in touch</p>
              <h2 style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 900, lineHeight: 0.95 }} className="text-5xl md:text-6xl text-white mb-4">
                Let&apos;s build<br />
                <em
                  style={{
                    fontStyle: 'italic',
                    background: 'linear-gradient(90deg, #d08aff, #f472b6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  something.
                </em>
              </h2>
              <p className="text-[#7c6a9e] text-sm max-w-xs leading-relaxed">
                Open to internships, collaborations, and research opportunities in AI/ML and backend/frontend engineering.
              </p>
            </div>
            <div className="flex flex-col gap-5">
              {[
                { label: 'Email', value: 'iremm_kalayy@hotmail.com', href: 'mailto:iremm_kalayy@hotmail.com' },
                { label: 'Phone', value: '+90 546 481 38 08', href: 'tel:+905464813808' },
                { label: 'GitHub', value: 'github.com/irem-kalay', href: 'https://github.com/irem-kalay' },
                { label: 'Location', value: 'Beykoz / Istanbul, Turkey', href: undefined },
              ].map(({ label, value, href }) => (
                <div key={label} className="flex items-baseline gap-6">
                  <span style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[#2d2040] text-[10px] tracking-widest w-16 shrink-0">{label}</span>
                  {href ? (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="text-[#f2eeff] text-sm hover:text-[#d08aff] transition-colors">
                      {value}
                    </a>
                  ) : (
                    <span className="text-[#7c6a9e] text-sm">{value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2d2040] px-8 md:px-16 lg:px-24 py-8 max-w-7xl mx-auto flex items-center justify-between">
        <span style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[#2d2040] text-xs">© 2025 İrem Kalay</span>
        <span style={{ fontFamily: 'JetBrains Mono, monospace' }} className="text-[#2d2040] text-xs">SWE · ML · RAG</span>
      </footer>

    </div>
  )
}
