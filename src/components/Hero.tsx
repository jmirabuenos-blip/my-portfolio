import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Portrait from "./Portrait";

const FACTS = [
  ["Based in", "Naga City, Philippines"],
  ["Studying", "BS Information Technology"],
  ["Focus", "Frontend & full-stack web"],
  ["Main stack", "React · Next.js · Django"],
];

export default function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="status">Open to internships & freelance work</p>
        <h1 id="hero-title">
          Hi, I’m Jaymer. I build web apps that are fast, clear, and easy to
          use.
        </h1>
        <p className="hero-lede">
          Frontend developer and 3rd-year IT student at Naga College
          Foundation. I work mostly with React, Next.js, and Django, and I care
          about the design as much as the code.
        </p>
        <div className="hero-actions">
          <Link href="#work" className="button button-primary">
            See my work <ArrowDown size={18} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="button">
            Get in touch <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="hero-portrait">
        <Portrait eager />
      </div>
      <dl className="hero-facts">
        {FACTS.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
