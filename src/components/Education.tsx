import { Reveal, SectionHeading } from './Reveal';

const EDUCATION_ITEMS = [
  {
    period: 'Current',
    institution: 'University of Technology and Entrepreneurship (UTE)',
    detail: "Bachelor's Degree — Major in Computer Science",
    subtext: 'Undergraduate Student · Est. Graduation: 2028',
  },
  {
    period: '2024',
    institution: 'ACE',
    detail: 'General English Program — IELTS Overall Band Score: 7.0',
    subtext: 'Academic communication and technical English proficiency',
  },
  {
    period: 'Ongoing',
    institution: 'Jumnom Tech',
    detail: 'Additional Learning — Python Programming',
    subtext: 'Software development concepts and programming fundamentals',
  },
];

export default function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="05" eyebrow="Education" title="Where I've studied" />

      <div className="relative space-y-8 border-l border-line pl-8">
        {EDUCATION_ITEMS.map((item, index) => (
          <Reveal key={item.institution} delay={0.1 * index} className="relative">
            <span className="absolute -left-[39px] top-1.5 h-3 w-3 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.4)]" />
            <p className="font-mono text-xs uppercase tracking-widest text-teal-400">
              {item.period}
            </p>
            <h3 className="mt-2 font-display text-xl font-medium text-ink">
              {item.institution}
            </h3>
            <p className="mt-1 text-sm text-muted">{item.detail}</p>
            {item.subtext && (
              <p className="mt-1 font-mono text-xs text-faint">{item.subtext}</p>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
