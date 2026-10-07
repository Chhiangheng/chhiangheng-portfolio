export default function Footer() {
  return (
    <footer className="relative mx-auto max-w-6xl px-6 py-10">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
        <p className="font-mono text-xs text-faint">
          © {new Date().getFullYear()} Pou Chhiangheng (Heng). Built with care.
        </p>
        <p className="font-mono text-xs text-faint">
          React · TypeScript · Tailwind · Motion
        </p>
      </div>
    </footer>
  );
}
