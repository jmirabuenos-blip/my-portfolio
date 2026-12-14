import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CALLOUTS } from "@/lib/portfolio";
import ContactCta from "@/components/ContactCta";
import Portrait from "@/components/Portrait";
import { SkillGrid } from "@/components/PersonalSections";

const NOW = [
  "Pursuing a BS in Information Technology at Naga College Foundation",
  "Building full-stack applications with React and Next.js",
  "Looking for internship and freelance opportunities",
  "Going deeper into backend systems and DevOps",
];

export default function AboutPage() {
  return (
    <>
      <div className="container page-body">
        <header className="page-heading page-heading-split">
          <div>
            <h1>About me</h1>
            <p>
              Frontend developer and IT student who builds fast, accessible web
              applications with React, Next.js, and full-stack workflows.
            </p>
          </div>
          <Portrait eager />
        </header>
        <section className="split" aria-labelledby="bg-heading">
          <h2 id="bg-heading">Background</h2>
          <div className="prose">
            <p>
              I started web development through self-directed learning and
              coursework, and grew from plain HTML and CSS to full-stack apps
              with modern frameworks.
            </p>
            <p>
              I’m completing a BS in Information Technology at Naga College
              Foundation, with coursework in software development, database
              systems, and network administration.
            </p>
            <p>
              <Link href="/education" className="text-link">
                My education <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>
        <section className="split" aria-labelledby="now-heading">
          <h2 id="now-heading">Right now</h2>
          <ul className="check-list">
            {NOW.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section className="split" aria-labelledby="how-heading">
          <h2 id="how-heading">How I work</h2>
          <ul className="check-list">
            {CALLOUTS.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section className="split" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Skills & tools</h2>
          <SkillGrid />
        </section>
      </div>
      <ContactCta />
    </>
  );
}
