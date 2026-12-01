import "./prosCons.css";

import ProSVG from "../../../assets/icons/heart.svg?react";
import ConSVG from "../../../assets/icons/heart-broken.svg?react";

export default function ProsCons({ pro, con }) {
    const pros = Array.isArray(pro) ? pro : [pro];
    const cons = Array.isArray(con) ? con : [con];

    return (
        <div className="pros-cons-wrapper">
            <div className="pros-cons-container">
                <ProSVG className="pros-cons-icon" />
                <div className="pros-cons-list">
                    <p className="body-bold pros-cons-label">LIKES</p>
                    {pros.map((value, index) => (
                        <p key={index}>{value}</p>
                    ))}
                </div>
            </div>
            <div className="pros-cons-container">
                <ConSVG className="pros-cons-icon" />
                <div className="pros-cons-list">
                    <p className="body-bold pros-cons-label">DISLIKES</p>
                    {cons.map((value, index) => (
                        <p key={index}>{value}</p>
                    ))}
                </div>
            </div>
        </div>
    );
}