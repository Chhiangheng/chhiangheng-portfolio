import { Reveal, SectionHeading } from './Reveal';

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="01" eyebrow="About" title="Who I am" />

      <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr]">
        <Reveal delay={0.1} className="space-y-5 text-[15px] leading-relaxed text-muted sm:text-base">
          <p>
            I&apos;m a Computer Science undergraduate student at the{' '}
            <span className="text-ink font-medium">
              University of Technology and Entrepreneurship (UTE)
            </span>{' '}
            with a strong foundation in building software, creating digital experiences, and continuously learning how technology can solve real problems.
          </p>

          <p>
            My journey into technology started with computer networking and system fundamentals, which inspired me to explore software development, UI/UX design, emerging AI tools, and cybersecurity. Since then, I have built desktop software, responsive web applications, and intuitive user interfaces while constantly challenging myself to learn new tools and paradigms.
          </p>

          <p>
            One of my greatest strengths is being a fast learner. I quickly adapt to new programming languages, frameworks, and workflows while working smoothly with others — I believe clear communication, empathy for the user, and teamwork matter just as much as technical skill.
          </p>

          <p>
            I enjoy experimenting with new ideas, breaking down complex requirements into manageable steps, and turning concepts into practical solutions. As a university student actively building and experimenting, I am excited about opportunities to collaborate on impactful software and digital product projects.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="glass glass-hover rounded-2xl p-6">
            <p className="eyebrow font-mono text-xs uppercase tracking-widest text-teal-400">
              Career Goal & Focus
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              To grow as a versatile software builder who crafts dependable applications with thoughtful user experiences — combining solid programming logic, user-centered thinking, and practical AI tools to solve real-world problems.
            </p>

            <div className="mt-6 border-t border-line pt-6 space-y-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-faint">
                  Education
                </p>
                <p className="mt-1 text-sm text-ink">
                  Computer Science Undergrad @ UTE
                </p>
                <p className="font-mono text-xs text-teal-400 mt-0.5">
                  Est. Graduation: 2028
                </p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-faint">
                  Based in
                </p>
                <p className="mt-1 text-sm text-ink">
                  Phnom Penh, Cambodia
                </p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-faint">
                  Core Balance
                </p>
                <p className="mt-1 text-xs text-muted">
                  Software · Digital / UX · AI Exploration
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
