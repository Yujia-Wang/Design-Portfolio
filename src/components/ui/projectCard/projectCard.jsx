import "./projectCard.css";

import { Link } from "react-router-dom";

function ProjectCard({ project }) {
    return (
        <Link to={project.path} className="project-card">
            <h2>{project.title}</h2>

        </Link>
    );
}

export default ProjectCard;