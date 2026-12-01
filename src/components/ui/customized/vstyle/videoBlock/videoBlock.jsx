import "./videoBlock.css";

import TextBlock from "../../../textBlock/textBlock";

export default function VideoBlock({ source, label, value }) {
    return (
        <div className="video-block-container">
            <div className="video-container">
                <video autoPlay muted loop className="vstyle-video">
                    <source src={source} />
                </video>
            </div>
            <div className="text-container">
                <TextBlock
                    variant="normal emphasis"
                    label={label}
                    value={value}
                />
            </div>
        </div>
    );
}