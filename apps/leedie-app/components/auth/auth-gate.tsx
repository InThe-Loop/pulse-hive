"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthGate({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const session = window.localStorage.getItem("leedie_demo_session");
        const workspace = window.localStorage.getItem("leedie_active_workspace");

        if (!session) {
            router.replace("/login");
            return;
        }

        if (!workspace) {
            router.replace("/workspaces");
            return;
        }

        setReady(true);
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
