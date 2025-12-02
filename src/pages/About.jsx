import React from "react";
import canCwicImg from "../assets/manika-can-cwic.jpeg";

export default function Projects() {
  return (
    <div className="container">
      <h1>Work Experience</h1>
      <div className="text-center mb-4">
        <img src={canCwicImg} alt="CAN-CWiC conference" className="img-fluid rounded" style={{ maxWidth: "500px" }} />
      </div>
      
      <div className="card mb-3">
        <div className="card-body">
          <h3>Junior Technology Consultant</h3>
          <h5>Content Bloom | Jan 2024 – Present</h5>
          <ul>
            <li>Worked with a team to deliver digital solutions for clients.</li>
            <li>Performed UAT testing and troubleshooting.</li>
            <li>Assisted in content migration and technical documentation.</li>
          </ul>
        </div>
      </div>

      <div className="card mb-3">
        <div className="card-body">
          <h3>Student House Manager</h3>
          <h5>Dalhousie University | 2023 – Present</h5>
          <ul>
            <li>Oversaw residence operations and supported student well-being.</li>
            <li>Managed conflict resolution and safety protocols.</li>
          </ul>
        </div>
      </div>

      <div className="card mb-3">
        <div className="card-body">
          <h3>Vice President External</h3>
          <h5>Dalhousie Women in Tech Society | 2024</h5>
          <ul>
            <li>Built industry connections and organized events.</li>
            <li>Assisted in community outreach and networking.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
