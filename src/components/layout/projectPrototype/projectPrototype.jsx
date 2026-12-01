import "./projectPrototype.css";

export default function ProjectPrototype({ image, title, width, buttonText, link }) {
    return (
        <div className="project-prototype-container">
            <img
                src={image}
                alt={title}
                className="project-prototype-image"
                style={{ width }}
            />
            <a
                href={link}
                target="_blank"
                className="project-prototype-button"
            >
                {buttonText}
            </a>
        </div>
    );
}