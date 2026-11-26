import { useId, type CSSProperties } from "react";

import { getAvatarById } from "../data/avatars";

type AvatarProps = {
    avatarId?: string | null;
    name?: string;
    size?: number;
    className?: string;
    decorative?: boolean;
};

export function Avatar({
    avatarId,
    name,
    size = 48,
    className,
    decorative = false,
}: AvatarProps) {
    const avatar = getAvatarById(avatarId);
    const instanceId = useId().replace(/:/g, "");

    const style: CSSProperties = {
        display: "block",
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: "50%",
        overflow: "hidden",
    };

    const hair = avatar.hair;
    const skin = avatar.skin;

    const hairBack = (() => {
        switch (avatar.hairStyle) {
            case "long":
            case "waves":
            case "braids":
            case "locs":
                return (
                    <path
                        d="M14 47C10 19 27 7 48 7C71 7 86 23 81 51L84 91H12L14 47Z"
                        fill={hair}
                    />
                );
            case "afro":
            case "curly":
            case "curls":
                return (
                    <>
                        <path
                            d="M13 49C7 23 24 6 48 6C73 6 89 25 82 52L81 81H15L13 49Z"
                            fill={hair}
                        />
                        {Array.from({ length: 13 }).map((_, index) => (
                            <circle
                                key={index}
                                cx={17 + index * 5.2}
                                cy={15 + (index % 3) * 2}
                                r={8 + (index % 2)}
                                fill={hair}
                            />
                        ))}
                    </>
                );
            case "bun":
                return (
                    <>
                        <circle cx="68" cy="15" r="13" fill={hair} />
                        <path
                            d="M15 47C12 20 28 8 48 8C70 8 83 23 80 50L79 82H17L15 47Z"
                            fill={hair}
                        />
                    </>
                );
            case "headwrap":
                return (
                    <path
                        d="M15 48C11 20 27 8 48 8C70 8 84 23 81 50L80 83H16L15 48Z"
                        fill={hair}
                    />
                );
            case "cap":
            case "fade":
            case "short":
            default:
                return (
                    <path
                        d="M17 45C15 20 29 9 48 9C68 9 82 22 79 47L76 76H20L17 45Z"
                        fill={hair}
                    />
                );
        }
    })();

    const hairFront = (() => {
        switch (avatar.hairStyle) {
            case "fade":
                return (
                    <>
                        <path d="M23 35C26 17 36 12 49 12C62 12 72 20 74 35C62 27 53 27 45 29C36 31 30 34 23 35Z" fill={hair} />
                        <path d="M22 37C25 33 28 31 32 30" stroke="#FFFFFF" strokeOpacity=".3" strokeWidth="2" fill="none" />
                    </>
                );
            case "long":
            case "waves":
                return (
                    <path
                        d="M20 41C17 17 32 10 48 10C67 10 79 23 76 42C66 31 57 28 47 29C36 29 27 36 20 41Z"
                        fill={hair}
                    />
                );
            case "braids":
            case "locs":
                return (
                    <>
                        <path d="M19 42C18 18 32 10 48 10C66 10 78 22 77 42C66 31 57 28 47 29C36 29 27 36 19 42Z" fill={hair} />
                        {[-1, 1].map((side) => (
                            <g key={side} fill="none" stroke={hair} strokeWidth="5" strokeLinecap="round">
                                <path d={side < 0 ? "M22 38C17 53 21 68 17 83" : "M74 38C79 53 75 68 79 83"} />
                                <path d={side < 0 ? "M28 37C24 51 28 65 25 78" : "M68 37C72 51 68 65 71 78"} strokeWidth="3" />
                            </g>
                        ))}
                    </>
                );
            case "afro":
            case "curly":
            case "curls":
                return (
                    <>
                        <path d="M17 40C15 18 30 9 48 9C68 9 82 24 78 42C68 31 60 27 49 27C36 27 26 35 17 40Z" fill={hair} />
                        {[25, 36, 48, 60, 71].map((x, index) => (
                            <circle key={x} cx={x} cy={17 + (index % 2) * 2} r="7" fill={hair} />
                        ))}
                    </>
                );
            case "bun":
                return <path d="M19 40C18 17 32 10 48 10C66 10 78 23 77 40C65 30 56 27 47 29C36 30 27 35 19 40Z" fill={hair} />;
            case "headwrap":
                return (
                    <g>
                        <path d="M18 37C20 16 33 9 48 9C64 9 77 18 78 37L70 33L62 38L53 32L43 38L33 32L25 39Z" fill="#F3B64C" />
                        <path d="M20 38C24 17 34 12 48 12C63 12 73 20 76 38" fill="none" stroke="#D87959" strokeWidth="4" />
                    </g>
                );
            case "cap":
                return (
                    <g>
                        <path d="M20 34C23 17 35 11 49 11C63 11 74 18 77 34Z" fill="#344C78" />
                        <path d="M17 35C32 31 60 31 79 36C73 43 35 44 17 35Z" fill="#263B63" />
                        <path d="M48 13V31" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="2" />
                    </g>
                );
            default:
                return <path d="M20 39C21 17 34 12 48 12C64 12 76 21 76 39C66 30 58 28 49 29C37 30 29 35 20 39Z" fill={hair} />;
        }
    })();

    const label = name || avatar.name;

    return (
        <svg
            viewBox="0 0 96 96"
            width={size}
            height={size}
            className={className}
            style={style}
            role={decorative ? undefined : "img"}
            aria-label={decorative ? undefined : label}
            aria-hidden={decorative ? true : undefined}
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <clipPath id={`avatar-clip-${instanceId}`}>
                    <circle cx="48" cy="48" r="48" />
                </clipPath>
                <linearGradient id={`avatar-shine-${instanceId}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#FFFFFF" stopOpacity=".24" />
                    <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
            </defs>

            <g clipPath={`url(#avatar-clip-${avatar.id})`}>
                <circle cx="48" cy="48" r="48" fill={avatar.background} />
                <circle cx="78" cy="17" r="23" fill={`url(#avatar-shine-${avatar.id})`} />
                <circle cx="12" cy="76" r="10" fill="#FFFFFF" opacity=".12" />

                <path d="M7 100C10 75 25 65 48 65C71 65 86 75 89 100Z" fill={avatar.shirt} />
                <path d="M37 65H59L61 79L48 89L35 79Z" fill={skin} />
                <path d="M34 77L48 88L62 77L70 100H26Z" fill="#FFFFFF" opacity=".12" />

                {hairBack}

                <ellipse cx="22" cy="49" rx="5" ry="8" fill={skin} />
                <ellipse cx="74" cy="49" rx="5" ry="8" fill={skin} />
                <path
                    d="M25 39C25 25 34 18 48 18C62 18 71 26 71 40V51C71 66 60 75 48 75C36 75 25 65 25 51V39Z"
                    fill={skin}
                />

                <ellipse cx="35" cy="58" rx="5" ry="2.5" fill="#E88F82" opacity=".22" />
                <ellipse cx="61" cy="58" rx="5" ry="2.5" fill="#E88F82" opacity=".22" />

                {hairFront}

                <path d="M36 46C39 44 42 44 44 46" stroke="#38251F" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M52 46C54 44 58 44 60 46" stroke="#38251F" strokeWidth="2" strokeLinecap="round" fill="none" />
                <ellipse cx="41" cy="51" rx="1.8" ry="2.2" fill="#30221E" />
                <ellipse cx="55" cy="51" rx="1.8" ry="2.2" fill="#30221E" />
                <path d="M47 53L45.5 58L48.5 59" stroke="#A66D5B" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M43 63C46 66 51 66 54 62" stroke="#914F4C" strokeWidth="2" strokeLinecap="round" fill="none" />

                {avatar.accessory === "glasses" && (
                    <g fill="none" stroke="#352D35" strokeWidth="2.4">
                        <rect x="31" y="45" width="17" height="13" rx="5.5" />
                        <rect x="49" y="45" width="17" height="13" rx="5.5" />
                        <path d="M48 50H49M31 49L27 47M66 49L70 47" />
                    </g>
                )}

                {(avatar.accessory === "hoops" || avatar.accessory === "earrings") && (
                    <g fill="none" stroke="#E9B64F" strokeWidth="2.8">
                        <circle cx="21" cy="58" r={avatar.accessory === "hoops" ? 4.5 : 2.5} />
                        <circle cx="75" cy="58" r={avatar.accessory === "hoops" ? 4.5 : 2.5} />
                    </g>
                )}

                {avatar.hairStyle === "headwrap" && (
                    <path d="M31 18C38 9 56 8 65 18C57 15 41 16 31 18Z" fill="#F7D36C" />
                )}
            </g>
        </svg>
    );
}
