import {
  Search,
  HelpCircle,
  Users,
  Layers,
  RefreshCw,
  BookOpen,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Workflow,
} from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

const WORK_PRINCIPLES = [
  {
    icon: Search,
    title: 'Research before building',
    description: 'Investigating problem constraints, requirements, and existing patterns before writing code.',
  },
  {
    icon: HelpCircle,
    title: 'Ask questions before assuming',
    description: 'Clarifying objectives and seeking feedback early rather than relying on unverified assumptions.',
  },
  {
    icon: Users,
    title: "Focus on the user's needs",
    description: 'Thinking about who will interact with the interface to make their workflow natural and intuitive.',
  },
  {
    icon: Layers,
    title: 'Break problems into smaller parts',
    description: 'Decomposing complex requirements into clear, testable, and manageable components.',
  },
  {
    icon: RefreshCw,
    title: 'Test ideas and iterate',
    description: 'Validating concepts through prototypes, observing what works, and refining continuously.',
  },
  {
    icon: BookOpen,
    title: 'Learn independently',
    description: 'Proactively exploring documentation, experimenting with code, and building practical projects.',
  },
  {
    icon: Workflow,
    title: 'Collaborate with teammates',
    description: 'Communicating clearly, respecting teammate contributions, and coordinating smoothly on group work.',
  },
  {
    icon: Sparkles,
    title: 'Use AI as an assistive tool',
    description: 'Leveraging AI for exploration and problem solving while carefully verifying and evaluating results.',
  },
  {
    icon: CheckCircle2,
    title: 'Care for tech logic & UX alike',
    description: 'Ensuring underlying software functionality is solid while delivering a clean, thoughtful user experience.',
  },
];

const LEARNING_FOCUS = [
  'Modern web development and interactive UI patterns',
  'PyQt6 desktop software architecture and database logic',
  'Networking fundamentals and practical cybersecurity awareness',
];

export default function HowIWork() {
  return (
    <section id="how-i-work" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        index="07"
        eyebrow="How I Work"
        title="Approach & thinking beyond code"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {WORK_PRINCIPLES.map((principle, index) => {
          const Icon = principle.icon;
          return (
            <Reveal key={principle.title} delay={0.05 * index}>
              <div className="glass glass-hover flex h-full flex-col justify-between rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-white/10 p-2 text-white shrink-0 mt-0.5">
                    <Icon size={16} />
                  </div>
                  <div>
                    <h3 className="font-display text-[15px] font-medium text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-14">
        <Reveal delay={0.2}>
          <div className="glass rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
              <p className="font-mono text-xs uppercase tracking-widest text-teal-400">
                Currently Learning & Exploring
              </p>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {LEARNING_FOCUS.map((focus) => (
                <div
                  key={focus}
                  className="rounded-xl border border-line bg-white/[0.02] p-4 font-mono text-xs text-muted"
                >
                  <p className="text-ink text-[13px] font-sans font-medium">
                    {focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
