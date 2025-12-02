import { useEffect, useState } from "react";
import axios from "axios";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
  axios.get("http://localhost:3001/projects")
      .then(res => setProjects(res.data))
      .catch(() => setProjects([]));
  }, []);

  const filteredProjects = projects.filter(project => {
    const search = searchTerm.toLowerCase();
    return (
      project.name?.toLowerCase().includes(search) ||
      project.description?.toLowerCase().includes(search) ||
      project.author?.toLowerCase().includes(search) ||
      project.languages?.some(tech => tech.toLowerCase().includes(search))
    );
  });

  return (
    <div className="container mt-4">
      <h1>Projects</h1>
      
      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ maxWidth: '400px' }}
      />

      {filteredProjects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        <div>
          {filteredProjects.map((project, index) => (
            <div key={index} className="card mb-3">
              <div className="card-header">
                <h3>{project.name}</h3>
                <small>{project.author}</small>
              </div>
              <div className="card-body">
                <p>{project.description}</p>
                <div>
                  {project.languages?.map((tech, i) => (
                    <span key={i} className="badge bg-secondary me-1">{tech}</span>
                  ))}
                </div>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-2">
                    View
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
