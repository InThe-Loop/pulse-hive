import type { ReactNode } from "react";

import "./EmptyState.css";

export interface EmptyStateProps {
    icon?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    className?: string;
}

export default function EmptyState({
    icon,
    title,
    description,
    className = "",
}: EmptyStateProps) {
    return (
        <div className={["ui-empty-state", className].filter(Boolean).join(" ")}>
            {icon && <div className="ui-empty-state-icon">{icon}</div>}
            <strong>{title}</strong>
            {description && <span>{description}</span>}
        </div>
    );
}
