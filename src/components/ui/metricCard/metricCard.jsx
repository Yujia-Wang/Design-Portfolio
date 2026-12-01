import "./metricCard.css";

import ProgressBar from "../progressBar/progressBar";

export default function MetricCard({ label, value, max }) {
    const percentage = (value / max) * 100;
    const roundedPercentage = Math.round(percentage);

    return (
        <div className="metric-card-container">
            <p className="label">{label}</p>
            <p className="heading-1 metric-card-value">
                {value}
                <span className="heading-3 metric-card-max">/ {max}</span>
            </p>
            <div className="metric-card-progress-container">
                <ProgressBar value={percentage} />
                <div className="metric-card-progress-info-container">
                    <p className="caption metric-card-progress-label">{label} Score</p>
                    <p className="caption-semibold metric-card-progress-value">{roundedPercentage}%</p>
                </div>
            </div>
        </div>
    );
}