import { Linkedin, Send, Phone, MapPin, Mail } from 'lucide-react';
import { Reveal, SectionHeading } from './Reveal';

const CONTACT_CHANNELS = [
  {
    type: 'link',
    label: 'LinkedIn',
    value: 'chhiangheng-pou',
    href: 'https://www.linkedin.com/in/chhiangheng-pou-01353b330',
    icon: Linkedin,
  },
  {
    type: 'link',
    label: 'Telegram',
    value: '@Chhiangheng',
    href: 'https://t.me/Chhiangheng',
    icon: Send,
  },
  {
    type: 'link',
    label: 'Phone',
    value: '077 594 587',
    href: 'tel:077594587',
    icon: Phone,
  },
  {
    type: 'info',
    label: 'Location',
    value: 'Phnom Penh, Cambodia',
    icon: MapPin,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        index="08"
        eyebrow="Contact"
        title="Let's build something"
      />

      <Reveal>
        <div className="glass rounded-3xl p-8 sm:p-12">
          <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                Open to internships, entry-level opportunities, and collaboration.
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                Whether it&apos;s a software development project, UI/UX design collaboration, an emerging technology exploration, or an internship opportunity — I&apos;d love to connect. Reach out through any of the channels here.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-[11px] font-mono text-faint">
                <span className="rounded-full border border-line px-3 py-1 text-muted">Internships</span>
                <span className="rounded-full border border-line px-3 py-1 text-muted">Entry-level Roles</span>
                <span className="rounded-full border border-line px-3 py-1 text-muted">Software & UX</span>
                <span className="rounded-full border border-line px-3 py-1 text-muted">Tech Collaboration</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {CONTACT_CHANNELS.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="glass glass-hover flex h-full flex-col gap-3 rounded-2xl p-5">
                    <Icon className="text-teal-400" size={20} />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-faint">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm text-ink truncate font-medium">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                if (item.type === 'link' && item.href) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block group"
                    >
                      {content}
                    </a>
                  );
                }

                return <div key={item.label}>{content}</div>;
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
