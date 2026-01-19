import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects }) {
  return (
    <section className="grid">
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
}