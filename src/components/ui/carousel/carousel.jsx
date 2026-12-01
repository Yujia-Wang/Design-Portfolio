import { useState, useEffect } from "react";

import "./carousel.css";

const interval = 5000;

export default function Carousel({ items }) {
    const [activeIndex, setActiveIndex] = useState(1);
    const [isPaused, setIsPaused] = useState(false);
    const [transitionEnabled, setTransitionEnabled] = useState(true);

    // Clone the first and last items
    const slides = [
        items[items.length - 1],
        ...items,
        items[0]
    ];
    
    // Automatically shift slides
    useEffect(() => {
        if (isPaused || items.length <= 1) return;

        const timer = setInterval(() => {
            setActiveIndex((prevIndex) => prevIndex + 1);
        }, interval);

        return () => clearInterval(timer);
    }, [items.length, isPaused]);

    // Handle infinite loop
    const handleTransitionEnd = () => {
        if (activeIndex === items.length + 1) {
            setTransitionEnabled(false);
            setActiveIndex(1);
        }

        if (activeIndex === 0) {
            setTransitionEnabled(false);
            setActiveIndex(items.length);
        }
    };

    // Re-enable transition after resetting position
    useEffect(() => {
        if (!transitionEnabled) {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    setTransitionEnabled(true);
                });
            });
        }
    }, [transitionEnabled]);

    // Navigate to a specific slide
    const handleDotClick = (index) => {
        setActiveIndex(index + 1);
    };

    // Get the actual item index for pagination
    const paginationIndex = (activeIndex - 1 + items.length) % items.length;

    if (items.length === 0) return null;

    return (
        <div
            className="carousel-container"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="carousel-viewport">
                <div
                    className="carousel-slides"
                    style={{
                        transform: `translateX(-${activeIndex * 100}%)`,
                        transition: transitionEnabled
                            ? "transform 0.6s ease-in-out"
                            : "none"
                    }}
                    onTransitionEnd={handleTransitionEnd}
                >
                    {slides.map((item, index) => (
                        <div className="carousel-slide" key={index}>
                            {item}
                        </div>
                    ))}
                </div>
            </div>

            <div className="carousel-pagination">
                <p className="caption-semibold carousel-decoration">&lt;</p>
                {items.map((_, index) => (
                    <button
                        key={index}
                        className={`carousel-dot ${
                            paginationIndex === index ? "active" : ""
                        }`}
                        onClick={() => handleDotClick(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        aria-current={
                            paginationIndex === index ? "true" : undefined
                        }
                    >
                        <span className="carousel-dot-fill"></span>
                    </button>
                ))}
                <p className="caption-semibold carousel-decoration">/&gt;</p>
            </div>
        </div>
    );
}