import "./textBlock.css";

export default function TextBlock({ label, value, secondaryText, variant }) {
    switch (variant) {
        case "normal emphasis":
            return (
                <div className="text-block-normal-emphasis-container">
                    <div className="text-block-normal-emphasis-label-container">
                        <p className="body-bold text-block-normal-emphasis-label">&lt;</p>
                        <p className="body-bold text-block-normal-emphasis-label">{label}</p>
                        <p className="body-bold text-block-normal-emphasis-label">/&gt;</p>
                    </div>
                    <p>{value}</p>
                </div>
            );

        case "medium emphasis":
            return (
                <div className="text-block-medium-emphasis-container">
                    <p className="body-semibold text-blobk-medium-emphasis-decoration">##</p>
                    <p className="body-semibold">{value}</p>
                </div>
            );

        case "strong emphasis":
            return (
                <div className="text-block-strong-emphasis-container">
                    {secondaryText && <p>{secondaryText}</p>}
                    <p className="heading-2 text-block-strong-emphasis-text">{value}</p>
                </div>
            );

        case "quote":
            return (
                <div className="text-block-quote-container">
                    <p className="heading-2 text-block-quote-decoration">&ldquo;</p>
                    <p className="body-semibold">{value}</p>
                    <p className="heading-2 text-block-quote-decoration">&rdquo;</p>
                </div>
            );

        case "finding":
            return (
                <div className="text-block-finding-container">
                    <p className="body-semibold text-block-finding-decoration">!</p>
                    <p className="body-medium">{value}</p>
                </div>
            );

        default:
            return null;
    }
}