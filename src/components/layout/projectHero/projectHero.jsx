import "./projectHero.css";

export default function ProjectHero(props) {
    return (
        <div className="project-hero-container">
            <img src={props.image} alt={props.title} className="project-hero-image" />
        </div>
    );
}