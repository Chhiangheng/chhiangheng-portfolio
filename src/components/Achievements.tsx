import { Award, GraduationCap } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

const ACHIEVEMENTS_DATA = [
  {
    icon: Award,
    year: '2025',
    title: 'Best Academic Performance',
    description: 'Honor — Term 1',
  },
  {
    icon: GraduationCap,
    year: 'Scholarship',
    title: '75% Scholarship',
    description: 'University of Technology and Entrepreneurship',
  },
  {
    icon: GraduationCap,
    year: 'Scholarship',
    title: '50% Scholarship',
    description: 'Sun and Moon University, South Korea',
  },
  {
    icon: Award,
    year: '2014',
    title: 'Best of the Best',
    description: 'Global Art Competition',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        index="06"
        eyebrow="Achievements"
        title="Milestones along the way"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {ACHIEVEMENTS_DATA.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={0.08 * index}>
              <div className="glass glass-hover flex items-start gap-4 rounded-2xl p-6">
                <div className="rounded-xl bg-white/10 p-2.5 text-white shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-faint">
                    {item.year}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{item.description}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
