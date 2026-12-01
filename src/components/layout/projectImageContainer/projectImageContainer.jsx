import "./projectImageContainer.css";

export default function ProjectImageContainer(props) {
    return (
        <div className="project-image-container">
            <img src={props.image} alt={props.title} className={`project-image ${props.noRadius ? 'no-rounded-corners' : ''}`} />
        </div>
    );
}