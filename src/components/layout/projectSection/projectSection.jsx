import "./projectSection.css";

export default function ProjectSection({ title, id, children }) {
    return (
        <div className="project-section-container" id={id}>
            <h2 className="heading-3 project-section-title">#{title}</h2>
            {children}
        </div>
    );
}