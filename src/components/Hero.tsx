import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FolderGit2, Download, ChevronDown } from 'lucide-react';
import ParticleCanvas from './ParticleCanvas';

const TYPEWRITER_WORDS = [
  'Computer Science Student',
  'Software & Web Developer',
  'UI/UX & Product Designer',
  'Exploring AI & Technology',
  'Problem Solver',
  'Fast Learner',
];

const STATS = [
  { label: 'Est. Grad', value: '2028' },
  { label: 'Core Domains', value: '5' },
  { label: 'Scholarship', value: '75%' },
  { label: 'IELTS', value: '7.0' },
];

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0);
  const [subText, setSubText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[index % words.length];
    const timer = setTimeout(
      () => {
        if (isDeleting) {
          if (subText.length > 0) {
            setSubText(currentWord.slice(0, subText.length - 1));
          } else {
            setIsDeleting(false);
            setIndex((prev) => prev + 1);
          }
        } else {
          if (subText.length < currentWord.length) {
            setSubText(currentWord.slice(0, subText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        }
      },
      isDeleting ? 40 : 70
    );

    return () => clearTimeout(timer);
  }, [subText, isDeleting, index, words]);

  return subText;
}

export default function Hero() {
  const typedRole = useTypewriter(TYPEWRITER_WORDS);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <ParticleCanvas />

      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="eyebrow font-mono text-sm uppercase tracking-widest text-teal-400">
            Phnom Penh, Cambodia
          </p>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl md:text-6xl">
            Hi, I&apos;m <span className="text-gradient">Heng</span>.
          </h1>

          <div className="mt-4 h-9 font-mono text-lg text-muted sm:text-xl flex items-center">
            <span>{typedRole}</span>
            <span className="animate-pulseSoft ml-0.5 text-teal-400">_</span>
          </div>

          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            Computer Science undergraduate student at UTE with a technical foundation who enjoys building software, creating digital experiences, exploring AI tools, and solving practical real-world problems.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-mono text-sm font-medium text-void transition-transform hover:scale-105"
            >
              <FolderGit2 size={16} />
              View Projects
            </a>
            <a
              href="/resume-placeholder.pdf"
              download
              className="glass glass-hover inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-sm font-medium text-ink"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>

          <div className="mt-14 grid max-w-md grid-cols-4 gap-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + 0.1 * i, duration: 0.5 }}
              >
                <p className="font-display text-xl font-semibold text-ink sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-faint">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="animate-float relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-line shadow-card bg-neutral-900">
            <img
              src="/images/heng-portrait.jpg"
              alt="Portrait of Pou Chhiangheng (Heng)"
              className="h-full w-full object-cover [filter:grayscale(15%)_brightness(0.82)_contrast(0.95)]"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/25 to-transparent" />
            <div className="absolute inset-0 bg-white/5 mix-blend-overlay" />
            <div className="absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/10" />
          </div>

          <div className="glass absolute -bottom-6 -left-6 rounded-2xl px-5 py-3 shadow-card">
            <p className="font-mono text-xs text-faint">Currently</p>
            <p className="mt-0.5 text-sm font-medium text-ink">CS Student @ UTE</p>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-faint transition-colors hover:text-teal-400"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
      >
        <ChevronDown size={20} />
      </motion.a>
    </section>
  );
}
