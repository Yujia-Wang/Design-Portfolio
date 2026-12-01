import "./projectHeader.css";

import BackButton from "../../ui/backButton/backButton";

export default function ProjectHeader({children}) {
    return (
        <div className="project-header-container">
            <div className="project-header-left">
                <BackButton />
            </div>
            <div className="project-header-center">
                <h1 className="heading-3 project-header-title">{children}</h1>
            </div>
            <div className="project-header-right">
                <p>placeholder</p>
            </div>
        </div>
    );
}