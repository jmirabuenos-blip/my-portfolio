import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ContactCta() {
  return (
    <section id="contact" className="cta container" aria-labelledby="cta-heading">
      <p className="status">Open to internships & freelance projects</p>
      <h2 id="cta-heading">Have a project or role in mind? Let’s talk.</h2>
      <div className="hero-actions">
        <a className="button button-primary" href="mailto:Jmirabuenos@gbox.ncf.edu.ph">
          Email me <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <Link className="button" href="/contact">
          Contact page
        </Link>
      </div>
    </section>
  );
}
