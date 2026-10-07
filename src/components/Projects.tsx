import { ExternalLink, Figma, Code, Users, Sparkles, Monitor } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

interface ProjectLink {
  label: string;
  url: string;
  icon?: 'external' | 'figma';
}

interface ProjectItem {
  id: string;
  badge: string;
  title: string;
  roleNote?: string;
  description: string;
  highlights: string[];
  techStack: string[];
  links: ProjectLink[];
  featured?: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'kiri-pos',
    badge: 'Team Project · Web Application',
    title: 'KIRI POS',
    roleNote: 'Frontend Contributor',
    description:
      'A modern point-of-sale system developed collaboratively as a team project. I focused on frontend development and routing, user experience, and UI implementation — integrating frontend features into the existing system structure and ensuring different modules coordinate smoothly.',
    highlights: [
      'Frontend development',
      'Frontend routing',
      'UI implementation',
      'User experience',
      'Working with existing system',
      'Connecting system modules',
    ],
    techStack: ['Vue', 'JavaScript', 'HTML', 'CSS', 'Team Project'],
    links: [
      {
        label: 'Visit Live Site',
        url: 'https://kiri-pos-dun.vercel.app',
        icon: 'external',
      },
    ],
    featured: true,
  },
  {
    id: 'reanmate',
    badge: 'Team Project · UX/UI Design & Product',
    title: 'ReanMate',
    roleNote: 'UX/UI Designer (Figma Make)',
    description:
      'A collaborative student learning platform developed with teammates. I personally led the UX/UI design using Figma Make, crafting user flows, designing screens and interactive states, and translating user needs into clean, intuitive interfaces that support focused study.',
    highlights: [
      'UX/UI design with Figma Make',
      'User flows & wireframing',
      'Interface design & hierarchy',
      'Designing screens & interactions',
      'Turning ideas into usable UI',
      'Team collaboration',
    ],
    techStack: ['Figma Make', 'UI/UX Design', 'User Flows', 'Prototyping', 'Team Project'],
    links: [
      {
        label: 'Visit Live App',
        url: 'https://z-rean-mate-abum.vercel.app/auth',
        icon: 'external',
      },
      {
        label: 'Figma Make Design',
        url: 'https://www.figma.com/make/hdNngm8pqtiCvjNC6NJkQs/ReanMate?t=noOHy8LgcLaSFAFD-1',
        icon: 'figma',
      },
    ],
    featured: true,
  },
  {
    id: 'numeral-converter',
    badge: 'Individual Project · Technical Foundation',
    title: 'Numeral System Converter',
    roleNote: 'Sole Developer',
    description:
      'A responsive terminal-inspired web utility built individually to demonstrate core programming logic and problem solving. Accurately handles base conversions across Binary, Decimal, Octal, and Hexadecimal notations with robust input handling and algorithmic conversion logic.',
    highlights: [
      'Number system conversion',
      'Binary, Decimal, Octal, Hex',
      'Input validation & handling',
      'Mathematical conversion logic',
      'Programming logic & structure',
      'Terminal-style UI design',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Algorithms', 'Individual Project'],
    links: [
      {
        label: 'Visit Live Site',
        url: 'https://numericalsytem-cyber-csm1.vercel.app',
        icon: 'external',
      },
    ],
  },
  {
    id: 'khmerlearn-ai',
    badge: 'AI Exploration · Learning Project',
    title: 'KhmerLearn AI',
    roleNote: 'Personal Exploration',
    description:
      'An exploratory learning project investigating how AI tools and AI-assisted development can assist software development and educational workflows. Focused on practical experimentation, learning how AI can support problem solving, understanding model capabilities and boundaries, and testing ideas.',
    highlights: [
      'AI-assisted development',
      'Experimenting with AI tools',
      'AI-assisted problem solving',
      'Exploring model capabilities',
      'Understanding AI limitations',
      'Testing ideas & evaluating output',
    ],
    techStack: ['AI-Assisted Dev', 'Web Prototype', 'AI Experimentation', 'Prompting', 'Educational Tech'],
    links: [
      {
        label: 'Visit Live Demo',
        url: 'https://hengdemokhmerlearnaidemo.vercel.app',
        icon: 'external',
      },
    ],
  },
  {
    id: 'hrms',
    badge: 'Desktop System · Individual Project',
    title: 'Human Resource Management System',
    roleNote: 'Sole Designer & Developer',
    description:
      'A desktop HRMS designed and built individually — from user research, wireframes, and interactive Figma prototyping to relational database schemas and a working PyQt6 desktop application.',
    highlights: [
      'User research',
      'UI/UX design & wireframes',
      'Figma prototype',
      'Database design',
      'Desktop system logic',
      'PyQt6 implementation',
    ],
    techStack: ['Python', 'PyQt6', 'MySQL', 'SQLite', 'Figma'],
    links: [
      {
        label: 'View Figma Prototype',
        url: 'https://www.figma.com/design/xWwqjRVrIQvsz2FuzBomQ1/Y2K-User-screen-UI?node-id=0-1',
        icon: 'figma',
      },
    ],
  },
  {
    id: 'car-dealer',
    badge: 'Web Project · Frontend',
    title: 'Car Dealer Website',
    roleNote: 'Frontend Project',
    description:
      'A responsive modern car dealership website built from scratch — focusing on layout structure, vehicle catalog presentation, and responsive interaction details.',
    highlights: [
      'UI design',
      'Frontend development',
      'Responsive design',
      'Website structure',
      'Interaction details',
      'Cross-device testing',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    links: [
      {
        label: 'Visit Live Site',
        url: 'https://chhiangheng.github.io/car-site/',
        icon: 'external',
      },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="04" eyebrow="Projects" title="Things I've built" />

      <div className="space-y-8">
        {PROJECTS.map((project, index) => (
          <Reveal key={project.id} delay={0.08 * index}>
            <div
              className={`glass glass-hover rounded-3xl p-8 sm:p-10 ${
                project.featured ? 'border-teal-400/25' : ''
              }`}
            >
              <div className="flex flex-col gap-8 md:flex-row md:justify-between">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-mono text-xs uppercase tracking-widest text-teal-400">
                      {project.badge}
                    </p>
                    {project.roleNote && (
                      <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] text-ink">
                        {project.roleNote}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2 text-xs text-muted"
                      >
                        <span className="h-1 w-1 shrink-0 rounded-full bg-teal-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4 md:w-56 md:shrink-0 justify-between">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col gap-2 pt-2">
                    {project.links.map((link) => {
                      const isFigma = link.icon === 'figma';
                      return (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className={
                            isFigma && project.links.length > 1
                              ? 'glass glass-hover inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs font-medium text-ink transition-transform hover:scale-105'
                              : 'inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 font-mono text-xs font-medium text-void transition-transform hover:scale-105'
                          }
                        >
                          {isFigma ? <Figma size={14} /> : <ExternalLink size={14} />}
                          <span>{link.label}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
