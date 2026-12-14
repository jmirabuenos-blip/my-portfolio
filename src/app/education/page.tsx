import { EDUCATION, CERTIFICATIONS } from "@/lib/portfolio";
import ContactCta from "@/components/ContactCta";

export default function EducationPage() {
  return (
    <>
      <div className="container page-body">
        <header className="page-heading">
          <h1>Education</h1>
          <p>
            Schools, qualifications, and certifications. Currently enrolled at
            Naga College Foundation, expected to graduate in 2026.
          </p>
        </header>
        <div className="timeline">
          {EDUCATION.map((item) => (
            <article key={item.school}>
              <span className="timeline-date">{item.period}</span>
              <div>
                <h2>{item.school}</h2>
                <p className="degree">{item.degree}</p>
                {item.note && <p className="note">{item.note}</p>}
                <ul>
                  {item.highlights.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <section className="split page-section" aria-labelledby="certs-heading">
          <h2 id="certs-heading">Certifications</h2>
          <div className="certs">
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.title}>
                <p>{cert.year}</p>
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
                {cert.note && <p>{cert.note}</p>}
              </article>
            ))}
          </div>
        </section>
      </div>
      <ContactCta />
    </>
  );
}
