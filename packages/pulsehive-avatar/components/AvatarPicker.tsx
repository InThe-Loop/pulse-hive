import { useEffect, useMemo, useState } from "react";

import { AVATARS } from "../data/avatars";
import { Avatar } from "./Avatar";

type AvatarPickerProps = {
    value?: string | null;
    onChange: (avatarId: string) => void;
    onClose: () => void;
    label?: string;
    size?: number;
    disabled?: boolean;
};

const AVATARS_PER_PAGE = 24;

export function AvatarPicker({
    value,
    onChange,
    onClose,
    label = "Choose your avatar",
    size = 58,
    disabled = false,
}: AvatarPickerProps) {
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);

    const filteredAvatars = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        if (!normalizedSearch) return AVATARS;

        return AVATARS.filter((avatar) =>
            avatar.name.toLowerCase().includes(normalizedSearch)
        );
    }, [search]);

    const pageCount = Math.max(
        1,
        Math.ceil(filteredAvatars.length / AVATARS_PER_PAGE)
    );

    const visibleAvatars = filteredAvatars.slice(
        page * AVATARS_PER_PAGE,
        (page + 1) * AVATARS_PER_PAGE
    );

    useEffect(() => {
        setPage(0);
    }, [search]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    const selectAvatar = (avatarId: string) => {
        if (disabled) return;
        onChange(avatarId);
        onClose();
    };

    return (
        <div
            className="leedie-avatar-modal-backdrop"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                className="leedie-avatar-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="leedie-avatar-modal-title"
            >
                <header className="leedie-avatar-modal-header">
                    <div>
                        <span className="leedie-avatar-modal-eyebrow">
                            MAKE IT YOU
                        </span>
                        <h2 id="leedie-avatar-modal-title">{label}</h2>
                        <p>Pick a look that feels like you.</p>
                    </div>

                    <button
                        type="button"
                        className="leedie-avatar-modal-close"
                        onClick={onClose}
                        aria-label="Close avatar picker"
                    >
                        <span aria-hidden="true">×</span>
                    </button>
                </header>

                <div className="leedie-avatar-search">
                    <span aria-hidden="true">⌕</span>
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Find an avatar by name..."
                        aria-label="Search avatars"
                        autoFocus
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                            aria-label="Clear search"
                        >
                            ×
                        </button>
                    )}
                </div>

                <div className="leedie-avatar-results-meta">
                    <span>
                        {filteredAvatars.length}{" "}
                        {filteredAvatars.length === 1 ? "avatar" : "avatars"}
                    </span>
                    <span>Choose your vibe</span>
                </div>

                {visibleAvatars.length > 0 ? (
                    <div className="leedie-avatar-grid" role="group" aria-label="Available avatars">
                        {visibleAvatars.map((avatar) => {
                            const selected = value === avatar.id;

                            return (
                                <button
                                    key={avatar.id}
                                    type="button"
                                    className={`leedie-avatar-option${selected ? " selected" : ""}`}
                                    disabled={disabled}
                                    aria-label={`Select ${avatar.name}`}
                                    aria-pressed={selected}
                                    title={avatar.name}
                                    onClick={() => selectAvatar(avatar.id)}
                                >
                                    <span className="leedie-avatar-option-image">
                                        <Avatar
                                            avatarId={avatar.id}
                                            size={size}
                                            decorative
                                        />
                                        {selected && (
                                            <span className="leedie-avatar-selected-check" aria-hidden="true">
                                                ✓
                                            </span>
                                        )}
                                    </span>
                                    <span className="leedie-avatar-option-name">
                                        {avatar.name}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                ) : (
                    <div className="leedie-avatar-empty">
                        <span aria-hidden="true">✦</span>
                        <strong>No avatars found</strong>
                        <p>Try another name.</p>
                    </div>
                )}

                {pageCount > 1 && (
                    <footer className="leedie-avatar-modal-footer">
                        <span>
                            Page {page + 1} of {pageCount}
                        </span>
                        <div>
                            <button
                                type="button"
                                onClick={() => setPage((current) => Math.max(0, current - 1))}
                                disabled={page === 0}
                            >
                                Previous
                            </button>
                            <button
                                type="button"
                                onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))}
                                disabled={page >= pageCount - 1}
                            >
                                Next
                            </button>
                        </div>
                    </footer>
                )}
            </section>
        </div>
    );
}
