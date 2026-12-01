import { Link } from "react-router-dom";

import "./backButton.css";

import BackSVG from "../../../assets/icons/back.svg?react";

export default function BackButton() {
    return (
        <Link to="/" className="button-back body-medium">
            <BackSVG className="button-back-icon" />
            Back
        </Link>
    );
}