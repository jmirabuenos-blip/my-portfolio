"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { MotionConfig } from "framer-motion";

const navigation = [
  ["Work", "/projects"],
  ["About", "/about"],
  ["Education", "/education"],
];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="site-header-inner container">
          <Link className="wordmark" href="/" onClick={() => setOpen(false)}>
            Jaymer Mirabuenos
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(([name, href]) => (
              <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
                {name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="nav-cta"
              aria-current={path === "/contact" ? "page" : undefined}
            >
              Contact
            </Link>
          </nav>
          <button
            ref={toggle}
            className="menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Mobile navigation"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setOpen(false);
                toggle.current?.focus();
              }
            }}
          >
            {[...navigation, ["Contact", "/contact"]].map(([name, href]) => (
              <Link
                href={href}
                key={href}
                aria-current={path === href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {name}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div className="site-footer-inner container">
          <span>© {new Date().getFullYear()} Jaymer Mirabuenos · Naga City, Philippines</span>
          <nav aria-label="Footer">
            <a href="https://github.com/jmirabuenos-blip" target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href="mailto:Jmirabuenos@gbox.ncf.edu.ph">Email</a>
            <a href="#main">Back to top</a>
          </nav>
        </div>
      </footer>
    </MotionConfig>
  );
}
