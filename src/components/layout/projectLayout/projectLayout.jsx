
import { useState, useRef, useEffect } from "react";

import ProjectHeader from "../projectHeader/projectHeader";
import StickyProjectHeader from "../stickyProjectHeader/stickyProjectHeader";

import "./projectLayout.css";

export default function ProjectLayout({
    children,
    title,
    menuOptions,
    activeSection,
    onSectionChange,
}) {
    const [isSticky, setIsSticky] = useState(false);
    const [isAtSectionGap, setIsAtSectionGap] = useState(false);
    const overviewSentinelRef = useRef(null);
    const contentRef = useRef(null);
    const stickyHeaderRef = useRef(null);

    // Detect when Overview reaches 36px from the viewport top.
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsSticky(!entry.isIntersecting);
            },
            {
                rootMargin: "13px 0px 0px 0px",
                threshold: 0,
            }
        );

        const sentinel = overviewSentinelRef.current;

        if (sentinel) {
            observer.observe(sentinel);
        }

        return () => observer.disconnect();
    }, []);

    // Detect whether the sticky header is approaching a section bottom.
    useEffect(() => {
        const checkSectionGap = () => {
            const header = stickyHeaderRef.current;

            const sections = contentRef.current?.querySelectorAll(
                ".project-section-container"
            );

            if (!header || !sections.length) return;

            // Check the position immediately below the sticky header.
            const headerBottom = header.getBoundingClientRect().bottom;

            const isOverSection = Array.from(sections).some((section) => {
                const rect = section.getBoundingClientRect();

                return rect.top <= headerBottom && rect.bottom > headerBottom;
            });

            setIsAtSectionGap(!isOverSection);
        };

        checkSectionGap();

        window.addEventListener("scroll", checkSectionGap);
        window.addEventListener("resize", checkSectionGap);

        return () => {
            window.removeEventListener("scroll", checkSectionGap);
            window.removeEventListener("resize", checkSectionGap);
        };
    }, []);

    // Track the currently active section.
    useEffect(() => {
        const sections = menuOptions
            .map((option) => document.getElementById(option.value))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            () => {
                const activeSections = sections
                    .map((section) => ({
                        id: section.id,
                        top: section.getBoundingClientRect().top,
                    }))
                    .filter((section) => section.top <= window.innerHeight * 0.3);

                if (activeSections.length > 0) {
                    const currentSection = activeSections.reduce(
                        (closest, section) =>
                            section.top > closest.top ? section : closest
                    );

                    onSectionChange(currentSection.id);
                }
            },
            {
                rootMargin: "0px 0px -70% 0px",
                threshold: 0,
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, [menuOptions, onSectionChange]);

    return (
        <div className="page-container">
            {/* Initial header */}
            <ProjectHeader>{title}</ProjectHeader>

            {/* Sticky header */}
            {isSticky && (
                <StickyProjectHeader
                    ref={stickyHeaderRef}
                    isAtSectionGap={isAtSectionGap}
                    menuOptions={menuOptions}
                    activeSection={activeSection}
                    onSectionChange={onSectionChange}
                >
                    {title}
                </StickyProjectHeader>
            )}

            {/* Project-specific content */}
            <div ref={contentRef} className="project-content">
                {children({ overviewSentinelRef })}
            </div>
        </div>
    );
}
