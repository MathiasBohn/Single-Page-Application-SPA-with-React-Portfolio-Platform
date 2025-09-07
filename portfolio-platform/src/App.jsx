import { useState } from "react";
import AddProjectForm from "./components/AddProjectForm";
import ProjectList from "./components/ProjectList";
import "./index.css";

export default function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "A project about waves and the sea - because water is so fucking great",
      description: "We did all the wet stuff. Clearly.",
      imageUrl: "https://picsum.photos/seed/brand/180",
    },
    {
      id: 2,
      title: "This project was about nature, which is why we used this picture",
      description: "Multiple leaves were involved. They were all green.",
      imageUrl: "https://picsum.photos/seed/dashboard/180",
    },
    {
      id: 3,
      title: "A project about the sky. Obivously",
      description: "(Honestly, we just took a picture of the sun and some clouds.)",
      imageUrl: "https://picsum.photos/seed/microsite/180",
    },
    {
      id: 4,
      title: "Loneliness is a thing... Is what we were going for here",
      description: "Dude on a bench. That's why we get paid a lot of money.",
      imageUrl: "https://picsum.photos/seed/mural/180",
    },
    {
      id: 5,
      title: "This is a bridge. Such a cool (expensive) project",
      description: "That's it. Nothing else to say...",
      imageUrl: "https://picsum.photos/seed/ar/180",
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = projects.filter((project) => {
    const query = searchQuery.trim().toLowerCase();
    if (query === "") return true;
    return (
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query)
    );
  });

  function handleAddProject(newProject) {
    setProjects((previous) => [...previous, { id: Date.now(), ...newProject }]);
  }

  function handleSearchChange(event) {
    setSearchQuery(event.target.value);
  }

  function handleClearSearch() {
    setSearchQuery("");
  }

  function handleRemoveProject(projectId) {
  setProjects((previous) => previous.filter((project) => project.id !== projectId));
}

  return (
    <main className="container">
      <header className="header">
        <h1>Super Duper Fucking Cool Project Showcase App. For Cool People.</h1>
      </header>

      <section className="card">
        <h2 className="section-title">Add A New Fucking Cool Project. Or Don't.</h2>
        <AddProjectForm onAdd={handleAddProject} />
      </section>

      <section className="card">
        <div className="search-row">
          <input
            className="search-input"
            placeholder="Search Projects"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          {searchQuery && (
            <button
              className="clear-btn"
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <hr className="divider" />
        <ProjectList projects={filteredProjects} onRemove={handleRemoveProject} />
      </section>
    </main>
  );
}