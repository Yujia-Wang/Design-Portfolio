import "./projectSubSection.css";

export default function ProjectSubSection(props) {
    return (
        <div className="project-subsection-container">
            <h3 className="heading-2 project-subsection-title">{props.title}</h3>
            {props.children}
        </div>
    );
}