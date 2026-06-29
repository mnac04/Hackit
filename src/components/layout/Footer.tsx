import Link from "next/link";

const LINKS = [
  { label: "Sobre", href: "/sobre" },
  { label: "Contactos", href: "/contactos" },
  { label: "Envios e devoluções", href: "/envios" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" },
];

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1180px] px-5 pb-16 pt-12">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <Link href="/" className="font-display text-xl font-extrabold tracking-tight">
          Hack<span style={{ color: "var(--gold)" }}>it</span>
        </Link>

        <nav className="flex flex-wrap gap-5" aria-label="Links de rodapé">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="footer-link text-sm"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>

      <p className="foot-note mt-8 font-mono text-[11px] uppercase tracking-[0.1em]">
        © {new Date().getFullYear()} Hackit · Todos os direitos reservados
      </p>
    </footer>
  );
}
