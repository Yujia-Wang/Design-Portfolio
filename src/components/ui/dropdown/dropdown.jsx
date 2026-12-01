import { useState, useRef, useEffect } from "react";

import "./dropdown.css";

import ChevronUpSVG from "../../../assets/icons/chevron-up.svg?react";
import ChevronDownSVG from "../../../assets/icons/chevron-down.svg?react";
import CheckSVG from "../../../assets/icons/check.svg?react";

export default function Dropdown({
    options = [],
    value,
    onChange,
}) {
    const [isOpen, setIsOpen] = useState(false);

    const dropdownRef = useRef(null);

    const selectedOption = options.find(
        (option) => option.value === value
    );

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Close dropdown when pressing Escape
    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        }

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    function handleSelect(option) {
        onChange(option.value);
        setIsOpen(false);

        document.getElementById(option.value)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }

    return (
        <div className="dropdown-container" ref={dropdownRef}>
            <button
                type="button"
                className={`dropdown-trigger ${isOpen ? "open" : ""}`}
                onClick={() => setIsOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                <span className="body-medium dropdown-trigger-text">{selectedOption?.label}</span>

                {isOpen ? (
                    <ChevronUpSVG />
                ) : (
                    <ChevronDownSVG />
                )}
            </button>

            {isOpen && (
                <ul className="dropdown-menu" role="listbox">
                    {options.map((option) => {
                        const isSelected = option.value === value;

                        return (
                            <li
                                key={option.value}
                                className={`dropdown-menu-item ${
                                    isSelected ? "selected" : ""
                                }`}
                                role="option"
                                tabIndex={0}
                                aria-selected={isSelected}
                                onClick={() => handleSelect(option)}
                            >
                                <span className={`${isSelected ? "body-bold" : "body-medium"}`}>{option.label}</span>

                                {isSelected && (
                                    <CheckSVG className="dropdown-check" />
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}