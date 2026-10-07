import { motion } from 'motion/react';
import { Code2, Database, Layout, Sparkles, ShieldCheck, Compass } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

const SKILLS_DATA = [
  {
    icon: Code2,
    title: 'Web & Frontend',
    level: 84,
    items: [
      'Vue',
      'JavaScript',
      'HTML',
      'CSS',
      'Web Development',
      'Git / GitHub',
    ],
  },
  {
    icon: Database,
    title: 'Software & Databases',
    level: 80,
    items: [
      'Python',
      'PyQt6',
      'MySQL',
      'SQLite',
      'System Architecture',
      'Programming Logic',
    ],
  },
  {
    icon: Layout,
    title: 'Digital & UI/UX',
    level: 82,
    items: [
      'UI/UX Design',
      'User Experience',
      'User Flows',
      'Interface Design',
      'User-Centered Thinking',
      'Digital Product Thinking',
    ],
  },
  {
    icon: Sparkles,
    title: 'AI & Emerging Tech',
    level: 78,
    items: [
      'AI-assisted development',
      'AI prompting',
      'Exploring AI tools & models',
      'AI experimentation',
      'Evaluating AI results',
      'Understanding AI limitations',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Networking & Security',
    level: 75,
    items: [
      'Networking Fundamentals',
      'Cybersecurity Fundamentals',
      'Cisco Packet Tracer',
      'Wireshark',
      'Network Analysis',
    ],
  },
  {
    icon: Compass,
    title: 'Research & Collaboration',
    level: 82,
    items: [
      'Understanding User Needs',
      'Problem Solving',
      'Independent Learning',
      'Team Collaboration',
      'Technical Documentation',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="02" eyebrow="Skills" title="What I bring to the table" />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS_DATA.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <Reveal key={skill.title} delay={0.08 * index}>
              <div className="glass glass-hover flex h-full flex-col rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white/10 p-2.5 text-white">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-lg font-medium text-ink">
                    {skill.title}
                  </h3>
                </div>

                <div className="mt-5">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                      className="h-full rounded-full bg-white"
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-[11px] text-faint">
                    {skill.level}% comfort level
                  </p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
