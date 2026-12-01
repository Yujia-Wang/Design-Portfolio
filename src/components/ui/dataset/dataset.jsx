import "./dataset.css";

import Tag from "../tag/tag";

export default function Dataset({
    label,
    value,
    variant = "text"
}) {
    const values = Array.isArray(value) ? value : [value];

    return (
        <div className="dataset-container">
            <p className="label">{label}</p>

            {variant === "tag" ? (
                <div className="dataset-tags-container">
                    {values.map((tag, index) => (
                        <Tag key={index}>{tag}</Tag>
                    ))}
                </div>
            ) : (
                values.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))
            )}
        </div>
    );
}