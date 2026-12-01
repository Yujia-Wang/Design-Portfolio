
import "./progressBar.css";

export default function ProgressBar({ value = 0, segments = 5 }) {
    const progressPerSegment = 100 / segments;

    return (
        <div
            className="progress-bar"
            role="progressbar"
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={100}
        >
            {Array.from({ length: segments }, (_, index) => {
                const segmentProgress = Math.min(
                    Math.max(value - index * progressPerSegment, 0),
                    progressPerSegment
                );

                const fillWidth =
                    (segmentProgress / progressPerSegment) * 100;

                return (
                    <div className="progress-bar-segment" key={index}>
                        <div
                            className="progress-bar-fill"
                            style={{ width: `${fillWidth}%` }}
                        />
                    </div>
                );
            })}
        </div>
    );
}
