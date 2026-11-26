"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";

function subscribeToAuth() {
    return () => {};
}

function getAuthSnapshot() {
    return Boolean(
        window.localStorage.getItem("leedie_demo_session") &&
        window.localStorage.getItem("leedie_active_workspace")
    );
}

export default function AuthGate({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();

    const ready = useSyncExternalStore(
        subscribeToAuth,
        getAuthSnapshot,
        () => false
    );

    useEffect(() => {
        const session = window.localStorage.getItem("leedie_demo_session");
        const workspace = window.localStorage.getItem("leedie_active_workspace");

        if (!session) {
            router.replace("/login");
        } else if (!workspace) {
            router.replace("/workspaces");
        }
    }, [router]);

    if (!ready) {
        return (
            <div className="auth-loading">
                <div className="auth-loading-brand">
                    <span>+</span> leedie
                </div>
                <div className="auth-loading-spinner" />
            </div>
        );
    }

    return <>{children}</>;
}
