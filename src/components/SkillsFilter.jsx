import { useState } from "react";

const skills = [
  { name: "Python", category: "Backend" },
  { name: "Java", category: "Backend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "SQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "AWS", category: "Cloud" },
  { name: "Git", category: "Tools" },
  { name: "Docker", category: "Tools" }
];

export default function SkillsFilter() {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(skills.map(s => s.category))];
  const filtered = skills.filter(s => category === "All" || s.category === category);

  return (
    <div className="mt-4">
      <div className="text-center mb-4">
        {categories.map(cat => (
          <button key={cat} className={`btn me-2 ${category === cat ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>
      <ul className="list-group">
        {filtered.map((skill, i) => (
          <li key={i} className="list-group-item d-flex justify-content-between">
            <span>{skill.name}</span>
            <span className="badge bg-secondary">{skill.category}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
