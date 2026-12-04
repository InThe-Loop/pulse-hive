"use client";

import {
    Children,
    isValidElement,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ChangeEvent,
    type FocusEventHandler,
    type KeyboardEvent,
    type ReactElement,
    type ReactNode,
    type SelectHTMLAttributes,
} from "react";

import "./SelectField.css";

export type SelectFieldSize = "small" | "medium" | "large";

export interface SelectFieldProps
    extends SelectHTMLAttributes<HTMLSelectElement> {
    controlSize?: SelectFieldSize;
}

interface SelectOption {
    value: string;
    label: ReactNode;
    disabled: boolean;
}

export default function SelectField({
    controlSize = "medium",
    className = "",
    children,
    value,
    defaultValue,
    onChange,
    onBlur,
    onFocus,
    disabled = false,
    name,
    required,
    form,
    id,
    title,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
}: SelectFieldProps) {
    const rootRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);
    const [internalValue, setInternalValue] = useState(
        String(defaultValue ?? ""),
    );

    const selectedValue = String(value ?? internalValue);
    const options = useMemo(
        () =>
            Children.toArray(children).flatMap((child) => {
                if (!isValidElement(child) || child.type !== "option") {
                    return [];
                }

                const option = child as ReactElement<{
                    value?: string | number;
                    disabled?: boolean;
                    children?: ReactNode;
                }>;

                return [
                    {
                        value: String(option.props.value ?? option.props.children ?? ""),
                        label: option.props.children,
                        disabled: Boolean(option.props.disabled),
                    },
                ];
            }),
        [children],
    );

    const selectedOption = options.find(
        (option) => option.value === selectedValue,
    );

    useEffect(() => {
        if (!open) return;

        const handlePointerDown = (event: PointerEvent) => {
            if (
                rootRef.current &&
                !rootRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };

        const handleKeyDown = (event: globalThis.KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
                triggerRef.current?.focus();
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    const selectOption = (option: SelectOption) => {
        if (option.disabled) return;

        if (value === undefined) {
            setInternalValue(option.value);
        }

        if (onChange) {
            const target = { value: option.value } as HTMLSelectElement;
            onChange({ target, currentTarget: target } as ChangeEvent<HTMLSelectElement>);
        }

        setOpen(false);
        triggerRef.current?.focus();
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
            return;
        }

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen((current) => !current);
        }
    };

    return (
        <div
            ref={rootRef}
            className={[
                "ui-select-field-wrap",
                `ui-select-field-${controlSize}`,
                open ? "ui-select-field-open" : "",
                disabled ? "ui-select-field-disabled" : "",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
        >
            <button
                ref={triggerRef}
                id={id}
                type="button"
                className="ui-select-field"
                disabled={disabled}
                aria-label={ariaLabel}
                aria-labelledby={ariaLabelledBy}
                aria-haspopup="listbox"
                aria-expanded={open}
                title={title}
                onClick={() => setOpen((current) => !current)}
                onKeyDown={handleKeyDown}
                onBlur={onBlur as FocusEventHandler<HTMLButtonElement>}
                onFocus={onFocus as FocusEventHandler<HTMLButtonElement>}
            >
                <span className="ui-select-field-value">
                    {selectedOption?.label ?? options[0]?.label ?? "Select an option"}
                </span>
                <svg
                    className="ui-select-field-chevron"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="m6 9 6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>

            {open && (
                <div className="ui-select-field-menu" role="listbox">
                    {options.map((option) => {
                        const active = option.value === selectedValue;

                        return (
                            <button
                                key={option.value}
                                type="button"
                                role="option"
                                aria-selected={active}
                                disabled={option.disabled}
                                className={[
                                    "ui-select-field-option",
                                    active ? "ui-select-field-option-active" : "",
                                ]
                                    .filter(Boolean)
                                    .join(" ")}
                                onClick={() => selectOption(option)}
                            >
                                <span>{option.label}</span>
                                {active && (
                                    <svg
                                        width="14"
                                        height="14"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="m5 12 4 4L19 6"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                )}
                            </button>
                        );
                    })}
                </div>
            )}

            {name && (
                <select
                    className="ui-select-field-native"
                    name={name}
                    form={form}
                    value={selectedValue}
                    required={required}
                    tabIndex={-1}
                    aria-hidden="true"
                    onChange={() => undefined}
                >
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            )}
        </div>
    );
}
