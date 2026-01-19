import { useState } from "react";
import ProjectList from "./components/ProjectList";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";

export default function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Brand Identity Design",
      description: "Complete rebranding for a tech startup.",
      image: "https://via.placeholder.com/400x250"
    },
    {
      id: 2,
      title: "E-commerce Website",
      description: "Modern online store with smooth UX.",
      image: "https://via.placeholder.com/400x250"
    }
  ]);

  const [search, setSearch] = useState("");

  const addProject = (project) => {
    setProjects([...projects, { ...project, id: Date.now() }]);
  };

  const filteredProjects = projects.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <header className="hero">
        <h1>Creative Agency Portfolio</h1>
        <p>Showcasing ideas, design, and innovation</p>
      </header>

      <SearchBar setSearch={setSearch} />
      <ProjectForm addProject={addProject} />
      <ProjectList projects={filteredProjects} />
    </div>
  );
}



