import "./funFilter.css";

export default function FunFilter({
    label,
    variant,
    items,
    activeIndex,
    activeItems = [],
    onChange
}) {
    return (
        <div className="fun-filter-container">
            <p className="label">{label}</p>
            <div className="fun-filter-button-group">
                {items.map((item, index) => {
                    const isActive = activeIndex === index;

                    switch (variant) {
                        case "icon":
                            return (
                                <button
                                    key={index}
                                    className={`fun-filter-icon-button ${isActive ? "active" : ""}`}
                                    onClick={() => onChange(index)}
                                >
                                    {item}
                                </button>
                            );

                        case "color":
                            return (
                                <button
                                    key={index}
                                    className={`fun-filter-color-button ${isActive ? "active" : ""}`}
                                    onClick={() => onChange(index)}
                                >
                                    <span
                                        className="fun-filter-color"
                                        style={{ background: item }}
                                    >
                                        <span className="fun-filter-color-pointer" />
                                    </span>
                                </button>
                            );

                        case "toggle":
                            return (
                                <button
                                    key={index}
                                    className={`fun-filter-icon-button ${
                                        activeItems.includes(index) ? "active" : ""
                                    }`}
                                    onClick={() => onChange(index)}
                                    aria-pressed={activeItems.includes(index)}
                                >
                                    {item}
                                </button>
                            );

                        default:
                            return null;
                    }
                })}
            </div>
        </div>
    );
}