import type {
    ButtonHTMLAttributes,
    ReactNode,
} from "react";

import "./Button.css";

export type ButtonVariant =
    | "primary"
    | "secondary"
    | "ghost"
    | "danger"
    | "accent";

export type ButtonSize =
    | "small"
    | "medium"
    | "large";

export interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    icon?: ReactNode;
    iconPosition?: "left" | "right";
    children: ReactNode;
    className?: string;
    mobileIconOnly?: boolean;
}

export default function Button({
    variant = "primary",
    size = "medium",
    icon,
    iconPosition = "left",
    children,
    className = "",
    mobileIconOnly = false,
    type = "button",
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={[
                "ui-button",
                `ui-button-${variant}`,
                `ui-button-${size}`,
                mobileIconOnly ? "ui-button-mobile-icon-only" : "",
                className,
            ].filter(Boolean).join(" ")}
            {...props}
        >
            {icon && iconPosition === "left" && (
                <span className="ui-button-icon">
                    {icon}
                </span>
            )}

            <span className="ui-button-label">{children}</span>

            {icon && iconPosition === "right" && (
                <span className="ui-button-icon">
                    {icon}
                </span>
            )}
        </button>
    );
}