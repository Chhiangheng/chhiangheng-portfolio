import { Reveal, SectionHeading } from './Reveal';

const TOOLBOX_GROUPS = [
  {
    category: 'Development',
    tools: [
      'Python',
      'JavaScript',
      'Vue',
      'HTML5',
      'CSS3',
      'PyQt6',
      'Git',
      'GitHub',
      'Visual Studio Code',
      'Node.js',
    ],
  },
  {
    category: 'Design & Prototyping',
    tools: [
      'Figma',
      'Figma Make',
      'Wireframing',
      'User Flows',
      'Interactive Prototyping',
      'Interface Design',
    ],
  },
  {
    category: 'AI Exploration & Tooling',
    tools: [
      'AI-Assisted Development',
      'Prompt Experimentation',
      'Model Exploration',
      'Result Verification',
      'Workflow Optimization',
    ],
  },
  {
    category: 'Networking & Security',
    tools: [
      'Cisco Packet Tracer',
      'Wireshark',
      'Shodan',
      'Nmap',
      'Kali Linux',
      'Network Analysis',
    ],
  },
  {
    category: 'Database & Data Storage',
    tools: ['MySQL', 'SQLite', 'phpMyAdmin'],
  },
];

export default function Toolbox() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-16">
      <SectionHeading index="03" eyebrow="Toolbox" title="Tools I reach for" />

      <div className="space-y-8">
        {TOOLBOX_GROUPS.map((group, index) => (
          <Reveal key={group.category} delay={0.07 * index}>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-faint">
              {group.category}
            </p>
            <div className="flex flex-wrap gap-3">
              {group.tools.map((tool) => (
                <span
                  key={tool}
                  className="glass glass-hover rounded-xl px-5 py-3 font-mono text-sm text-ink cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
