import "./stickyProjectHeader.css";

import BackButton from "../../ui/backButton/backButton";
import Dropdown from "../../ui/dropdown/dropdown";

export default function StickyProjectHeader({
    children,
    isAtSectionGap,
    ref,
    menuOptions,
    activeSection,
    onSectionChange,
}) {
    return (
        <div
            ref={ref}
            className="project-sticky-header-wrapper"
        >
            <div
                className={`project-sticky-header-container ${
                    isAtSectionGap ? "at-section-gap" : ""
                }`}
            >
                <div className="project-sticky-header-left">
                    <BackButton />
                </div>
                <div className="project-sticky-header-center">
                    <h1 className="heading-3 project-sticky-header-title">{children}</h1>
                </div>
                <div className="project-sticky-header-right">
                    <Dropdown
                        options={menuOptions}
                        value={activeSection}
                        onChange={onSectionChange}
                    />
                </div>
            </div>
        </div>
        
    );
}