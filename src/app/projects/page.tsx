import ProjectGallery from "@/components/ProjectGallery";
import ContactCta from "@/components/ContactCta";

export default function ProjectsPage() {
  return (
    <>
      <div className="container page-body">
        <header className="page-heading">
          <h1>Projects</h1>
          <p>
            Things I’ve designed, built, and shipped, across frontend and
            full-stack development.
          </p>
        </header>
        <ProjectGallery filters />
      </div>
      <ContactCta />
    </>
  );
}
