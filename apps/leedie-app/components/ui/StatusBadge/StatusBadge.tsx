import type { HTMLAttributes, ReactNode } from "react";

import "./StatusBadge.css";

export type StatusBadgeVariant = "dot" | "pill";
export type StatusBadgeTone =
    | "new"
    | "pending"
    | "review"
    | "active"
    | "success"
    | "warning"
    | "danger"
    | "neutral";

export interface StatusBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
    label: ReactNode;
    variant?: StatusBadgeVariant;
    tone?: StatusBadgeTone;
}

export default function StatusBadge({
    label,
    variant = "pill",
    tone = "neutral",
    className = "",
    ...props
}: StatusBadgeProps) {
    return (
        <span
            className={[
                "ui-status-badge",
                `ui-status-badge-${variant}`,
                `ui-status-badge-${tone}`,
                className,
            ].filter(Boolean).join(" ")}
            {...props}
        >
            {variant === "dot" && <span className="ui-status-badge-indicator" aria-hidden="true" />}
            <span className="ui-status-badge-label">{label}</span>
        </span>
    );
}
