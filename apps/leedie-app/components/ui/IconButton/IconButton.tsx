import type { ButtonHTMLAttributes, ReactNode } from "react";

import "./IconButton.css";

export interface IconButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
}

export default function IconButton({
    children,
    className = "",
    type = "button",
    ...props
}: IconButtonProps) {
    return (
        <button
            type={type}
            className={["ui-icon-button", className]
                .filter(Boolean)
                .join(" ")}
            {...props}
        >
            {children}
        </button>
    );
}
