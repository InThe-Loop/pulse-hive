import type { ReactNode } from "react";
import "./MetricCard.css";

export type MetricCardVariant =
    | "purple"
    | "orange"
    | "blue"
    | "green";

export interface MetricCardProps {
    label: string;
    value: ReactNode;
    supportingText?: ReactNode;
    icon: ReactNode;
    variant?: MetricCardVariant;
    className?: string;
}

export default function MetricCard({
    label,
    value,
    supportingText,
    icon,
    variant = "purple",
    className = "",
}: MetricCardProps) {
    return (
        <article
            className={`ui-metric-card ${className}`.trim()}
        >
            <div className="ui-metric-card-top">
                <span>{label}</span>

                <span className={`ui-metric-card-icon ui-metric-card-icon-${variant}`}>
                    {icon}
                </span>
            </div>

            <strong className="ui-metric-card-value">
                {value}
            </strong>

            {supportingText && (
                <small className="ui-metric-card-supporting">
                    {supportingText}
                </small>
            )}
        </article>
    );
}