import type { HTMLAttributes } from "react";

import "./Avatar.css";

export type AvatarTone = "peach" | "purple" | "yellow" | "green" | "blue";
export type AvatarSize = "small" | "medium" | "large" | "profile";

export type AvatarProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    initials: string;
    tone?: AvatarTone;
    size?: AvatarSize;
};

export default function Avatar({
    initials,
    tone = "purple",
    size = "medium",
    className = "",
    ...props
}: AvatarProps) {
    return (
        <div
            className={["ui-avatar", `ui-avatar-tone-${tone}`, `ui-avatar-size-${size}`, className]
                .filter(Boolean)
                .join(" ")}
            aria-hidden="true"
            {...props}
        >
            {initials}
        </div>
    );
}
