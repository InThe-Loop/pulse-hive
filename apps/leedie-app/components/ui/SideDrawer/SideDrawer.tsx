"use client";

import {
    useEffect,
    type MouseEvent,
    type ReactNode,
} from "react";

import { X } from "lucide-react";

import "./SideDrawer.css";

export interface SideDrawerProps {
    open: boolean;
    onClose: () => void;
    eyebrow?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
    width?: string;
    className?: string;
    closeOnBackdrop?: boolean;
    closeOnEscape?: boolean;
}

export default function SideDrawer({
    open,
    onClose,
    eyebrow,
    title,
    description,
    children,
    footer,
    width = "500px",
    className = "",
    closeOnBackdrop = true,
    closeOnEscape = true,
}: SideDrawerProps) {
    useEffect(() => {
        if (!open || !closeOnEscape) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open, closeOnEscape, onClose]);

    useEffect(() => {
        if (!open) {
            return;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [open]);

    if (!open) {
        return null;
    }

    const handleBackdropMouseDown = (
        event: MouseEvent<HTMLDivElement>,
    ) => {
        if (
            closeOnBackdrop &&
            event.target === event.currentTarget
        ) {
            onClose();
        }
    };

    return (
        <div
            className="ui-drawer-backdrop"
            onMouseDown={handleBackdropMouseDown}
        >
            <aside
                className={`ui-drawer ${className}`.trim()}
                style={{ "--ui-drawer-width": width } as React.CSSProperties}
                role="dialog"
                aria-modal="true"
                aria-labelledby="ui-drawer-title"
            >
                <header className="ui-drawer-header">
                    <div className="ui-drawer-heading">
                        {eyebrow && (
                            <span className="ui-drawer-eyebrow">
                                {eyebrow}
                            </span>
                        )}

                        <h2 id="ui-drawer-title">
                            {title}
                        </h2>

                        {description && (
                            <p>{description}</p>
                        )}
                    </div>

                    <button
                        type="button"
                        className="ui-drawer-close"
                        onClick={onClose}
                        aria-label="Close drawer"
                    >
                        <X size={20} />
                    </button>
                </header>

                <div className="ui-drawer-body">
                    {children}
                </div>

                {footer && (
                    <footer className="ui-drawer-footer">
                        {footer}
                    </footer>
                )}
            </aside>
        </div>
    );
}