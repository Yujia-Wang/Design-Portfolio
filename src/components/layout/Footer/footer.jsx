import "./footer.css";

import LoveSVG from "../../../assets/icons/hearts.svg?react";
import CoffeeSVG from "../../../assets/icons/cup-straw-swoosh.svg?react";

export default function Footer() {
    return (
        <div className="footer-container">
            <div className="footer-left">
                <p>Made with</p>
                <LoveSVG />
                <p>and</p>
                <CoffeeSVG />
                <p>in China.</p>
            </div>
            <div className="footer-right">
                <p>Yujia (Bobo) Wang © 2026. All Rights Reserved.</p>
            </div>
        </div>
    );
}