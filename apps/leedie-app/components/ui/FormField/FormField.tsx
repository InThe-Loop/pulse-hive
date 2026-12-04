import type { ReactNode } from "react";

import "./FormField.css";

export interface FormFieldProps {
    label: ReactNode;
    children: ReactNode;
    optional?: boolean;
    className?: string;
}

export default function FormField({
    label,
    children,
    optional = false,
    className = "",
}: FormFieldProps) {
    return (
        <label className={["ui-form-field", className].filter(Boolean).join(" ")}>
            <span className="ui-form-field-label">
                {label}
                {optional && (
                    <span className="ui-form-field-optional">Optional</span>
                )}
            </span>
            {children}
        </label>
    );
}
