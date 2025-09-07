const FALLBACK_IMAGE = "https://picsum.photos/seed/fallback/180";

export default function ProjectList({ projects, onRemove }) {
  if (projects.length === 0) {
    return <p className="empty">No projects found.</p>;
  }

  function useFallbackImage(event) {
    event.currentTarget.src = FALLBACK_IMAGE;
  }

  return (
    <ul className="list">
      {projects.map((project) => (
        <li key={project.id} className="list-item">
          <img
            className="thumb-img"
            src={project.imageUrl || FALLBACK_IMAGE}
            alt={project.title}
            loading="lazy"
            onError={useFallbackImage}
          />
          <div className="item-main">
           <h3 className="item-title">{project.title}</h3>
            <p className="item-desc">{project.description}</p>
            </div>
             <button
                 type="button"
                className="btn-remove"
                onClick={() => onRemove(project.id)}
                aria-label={`Remove ${project.title}`}
                 title="Remove project"
             >
                Remove
              </button>
        </li>
        
      ))}
    </ul>
  );
}