import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "./Hero";
import ProjectGallery from "./ProjectGallery";
import ContactCta from "./ContactCta";
import { SkillGrid } from "./PersonalSections";
import { EDUCATION } from "@/lib/portfolio";

export default function HomePortfolio() {
  return (
    <>
      <Hero />

      <section id="work" className="section container" aria-labelledby="work-heading">
        <div className="section-head">
          <h2 id="work-heading">Selected work</h2>
          <p>Full-stack and frontend apps, built and deployed for real users.</p>
        </div>
        <ProjectGallery />
        <p className="section-foot">
          <Link href="/projects" className="text-link">
            All projects <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </p>
      </section>

      <section id="about" className="section container split" aria-labelledby="about-heading">
        <h2 id="about-heading">About</h2>
        <div className="prose">
          <p>
            I’m a frontend developer focused on clean, performant web
            experiences. I work mainly with React and Next.js, and I care about
            both the code and the design.
          </p>
          <p>
            I’m in my 3rd year of Information Technology at Naga College
            Foundation, building projects through coursework and independent
            practice.
          </p>
          <p>
            <Link href="/about" className="text-link">
              More about me <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <section className="section container" aria-labelledby="skills-heading">
        <div className="section-head">
          <h2 id="skills-heading">Skills & tools</h2>
          <p>Languages, frameworks, and tools I use across my projects.</p>
        </div>
        <SkillGrid />
      </section>

      <section id="education" className="section container" aria-labelledby="education-heading">
        <div className="section-head">
          <h2 id="education-heading">Education</h2>
          <Link href="/education" className="text-link">
            Full history <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="timeline">
          {EDUCATION.map((item) => (
            <article key={item.school}>
              <span className="timeline-date">{item.period}</span>
              <div>
                <h3>{item.school}</h3>
                <p className="degree">{item.degree}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
