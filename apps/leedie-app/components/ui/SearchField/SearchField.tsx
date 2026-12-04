import type { CSSProperties, InputHTMLAttributes } from "react";
import { Search, X } from "lucide-react";

import "./SearchField.css";

export type SearchFieldSize = "small" | "medium" | "large";
export type SearchFieldTone = "neutral" | "rose";

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "size" | "type"> {
    value: string;
    onChange: (value: string) => void;
    onClear?: () => void;
    size?: SearchFieldSize;
    tone?: SearchFieldTone;
    clearable?: boolean;
    containerStyle?: CSSProperties;
    iconSize?: number;
}

export default function SearchField({
    value,
    onChange,
    onClear,
    size = "medium",
    tone = "neutral",
    clearable = true,
    containerStyle,
    iconSize = 17,
    placeholder = "Search...",
    ...inputProps
}: SearchFieldProps) {
    const handleClear = () => {
        onClear?.();
        if (!onClear) onChange("");
    };

    return (
        <div className={`ui-search-field ui-search-field-${size} ui-search-field-${tone}`} style={containerStyle}>
            <Search size={iconSize} aria-hidden="true" />
            <input
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                {...inputProps}
            />
            {clearable && value && (
                <button type="button" onClick={handleClear} aria-label="Clear search">
                    <X size={15} />
                </button>
            )}
        </div>
    );
}
