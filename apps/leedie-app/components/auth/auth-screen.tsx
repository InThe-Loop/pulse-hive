"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    MessageCircle,
    Plus,
    Store,
    UserRound,
} from "lucide-react";
import "./auth.css";

type AuthScreenProps = {
    mode: "login" | "register" | "verify" | "onboarding" | "workspaces";
};

const SESSION_KEY = "leedie_demo_session";
const WORKSPACE_KEY = "leedie_demo_workspaces";
const EMAIL_KEY = "leedie_demo_email";

const initialWorkspaces = [
    { id: "workspace-1", name: "My Business", type: "Online store", initials: "MB" },
];

export default function AuthScreen({ mode }: AuthScreenProps) {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [businessName, setBusinessName] = useState("");
    const [businessType, setBusinessType] = useState("Online store");
    const [country, setCountry] = useState("South Africa");
    const [currency, setCurrency] = useState("ZAR");

    const [selectedWorkspace, setSelectedWorkspace] = useState("workspace-1");
    const [workspaces, setWorkspaces] = useState(initialWorkspaces);

    useEffect(() => {
        const stored = window.localStorage.getItem(WORKSPACE_KEY);

        if (stored) {
            try {
                const parsed = JSON.parse(stored);

                if (Array.isArray(parsed) && parsed.length > 0) {
                    setWorkspaces(parsed);
                    setSelectedWorkspace(parsed[0].id);
                }
            } catch {
                setWorkspaces(initialWorkspaces);
            }
        }
    }, []);

    const storedEmail =
        typeof window !== "undefined"
            ? window.localStorage.getItem(EMAIL_KEY) || "hello@example.com"
            : "hello@example.com";

    const goTo = (path: string) => {
        router.push(path);
    };

    const handleLogin = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        if (!email.trim() || !password.trim()) {
            setError("Enter your email address and password.");
            return;
        }

        setLoading(true);

        window.localStorage.setItem(EMAIL_KEY, email.trim());
        window.localStorage.setItem(SESSION_KEY, "demo-authenticated");
        window.localStorage.setItem(
            WORKSPACE_KEY,
            JSON.stringify(initialWorkspaces)
        );

        router.push("/workspaces");
    };

    const handleRegister = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        if (!name.trim() || !email.trim() || password.length < 8) {
            setError("Complete all fields. Your password must contain at least 8 characters.");
            return;
        }

        setLoading(true);
        window.localStorage.setItem(EMAIL_KEY, email.trim());
        router.push("/verify-email");
    };

    const handleVerification = () => {
        window.localStorage.setItem(SESSION_KEY, "demo-authenticated");
        router.push("/onboarding");
    };

    const handleOnboarding = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        if (!businessName.trim()) {
            setError("Enter your business name to continue.");
            return;
        }

        const workspace = {
            id: `workspace-${Date.now()}`,
            name: businessName.trim(),
            type: businessType,
            initials: businessName
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part[0])
                .join("")
                .toUpperCase(),
            country,
            currency,
        };

        const existing = window.localStorage.getItem(WORKSPACE_KEY);
        const existingWorkspaces = existing ? JSON.parse(existing) : [];

        const nextWorkspaces = [
            ...existingWorkspaces,
            workspace,
        ];

        window.localStorage.setItem(
            WORKSPACE_KEY,
            JSON.stringify(nextWorkspaces)
        );

        router.push("/workspaces");
    };

    const handleWorkspaceContinue = () => {
        const workspace = workspaces.find(
            (item) => item.id === selectedWorkspace
        );

        if (!workspace) {
            setError("Choose a workspace to continue.");
            return;
        }

        window.localStorage.setItem(
            "leedie_active_workspace",
            JSON.stringify(workspace)
        );

        router.push("/");
    };

    const handleCreateWorkspace = () => {
        router.push("/onboarding");
    };

    const handleLogout = () => {
        window.localStorage.removeItem(SESSION_KEY);
        window.localStorage.removeItem("leedie_active_workspace");
        router.push("/login");
    };

    const renderBrand = () => (
        <div className="auth-brand">
            <span className="auth-brand-plus">+</span>
            <span>leedie</span>
        </div>
    );

    const renderFooter = () => (
        <div className="auth-footer">
            <span>© {new Date().getFullYear()} leedie</span>
            <span>From hello to sold.</span>
        </div>
    );

    if (mode === "login") {
        return (
            <div className="auth-page">
                <div className="auth-main">
                    {renderBrand()}

                    <div className="auth-card">
                        <div className="auth-heading">
                            <span className="auth-eyebrow">WELCOME BACK</span>
                            <h1>Good to see you.</h1>
                            <p>Sign in to pick up where your business left off.</p>
                        </div>

                        <form onSubmit={handleLogin} className="auth-form">
                            <label className="auth-field">
                                <span>Email address</span>
                                <div className="auth-input-wrap">
                                    <Mail size={17} />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(event) => setEmail(event.target.value)}
                                        placeholder="you@yourbusiness.co.za"
                                        autoComplete="email"
                                        required
                                    />
                                </div>
                            </label>

                            <label className="auth-field">
                                <span>Password</span>
                                <div className="auth-input-wrap">
                                    <LockKeyhole size={17} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="auth-password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                    </button>
                                </div>
                            </label>

                            <div className="auth-form-options">
                                <label className="auth-checkbox">
                                    <input type="checkbox" defaultChecked />
                                    <span>Remember me</span>
                                </label>
                                <button
                                    type="button"
                                    className="auth-link-button"
                                    onClick={() => setError("Password recovery will be enabled when authentication is connected.")}
                                >
                                    Forgot password?
                                </button>
                            </div>

                            {error && <div className="auth-error">{error}</div>}

                            <button className="auth-submit" type="submit" disabled={loading}>
                                {loading ? "Signing in..." : "Sign in"}
                                <ArrowRight size={17} />
                            </button>
                        </form>

                        <div className="auth-switch">
                            Don't have an account?{" "}
                            <button onClick={() => goTo("/register")}>Create an account</button>
                        </div>
                    </div>

                    {renderFooter()}
                </div>

                <AuthVisual />
            </div>
        );
    }

    if (mode === "register") {
        return (
            <div className="auth-page">
                <div className="auth-main">
                    {renderBrand()}

                    <div className="auth-card">
                        <div className="auth-heading">
                            <span className="auth-eyebrow">LET'S GET STARTED</span>
                            <h1>Make selling feel simpler.</h1>
                            <p>Create your leedie account and bring your conversations and sales together.</p>
                        </div>

                        <form onSubmit={handleRegister} className="auth-form">
                            <label className="auth-field">
                                <span>Your name</span>
                                <div className="auth-input-wrap">
                                    <UserRound size={17} />
                                    <input
                                        value={name}
                                        onChange={(event) => setName(event.target.value)}
                                        placeholder="Your full name"
                                        autoComplete="name"
                                        required
                                    />
                                </div>
                            </label>

                            <label className="auth-field">
                                <span>Email address</span>
                                <div className="auth-input-wrap">
                                    <Mail size={17} />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(event) => setEmail(event.target.value)}
                                        placeholder="you@yourbusiness.co.za"
                                        autoComplete="email"
                                        required
                                    />
                                </div>
                            </label>

                            <label className="auth-field">
                                <span>Password</span>
                                <div className="auth-input-wrap">
                                    <LockKeyhole size={17} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        placeholder="At least 8 characters"
                                        autoComplete="new-password"
                                        minLength={8}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="auth-password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                    </button>
                                </div>
                            </label>

                            <p className="auth-terms">
                                By creating an account, you agree to our Terms of Service and Privacy Policy.
                            </p>

                            {error && <div className="auth-error">{error}</div>}

                            <button className="auth-submit" type="submit" disabled={loading}>
                                {loading ? "Creating account..." : "Create account"}
                                <ArrowRight size={17} />
                            </button>
                        </form>

                        <div className="auth-switch">
                            Already have an account?{" "}
                            <button onClick={() => goTo("/login")}>Sign in</button>
                        </div>
                    </div>

                    {renderFooter()}
                </div>

                <AuthVisual />
            </div>
        );
    }

    if (mode === "verify") {
        return (
            <div className="auth-page auth-centered-page">
                <div className="auth-centered-card">
                    {renderBrand()}

                    <div className="auth-verification-icon">
                        <Mail size={28} />
                    </div>

                    <span className="auth-eyebrow">ONE QUICK STEP</span>
                    <h1>Check your inbox.</h1>
                    <p>
                        We've prepared an email verification step for{" "}
                        <strong>{storedEmail}</strong>. Verify your address to continue setting up your workspace.
                    </p>

                    <div className="auth-demo-notice">
                        <strong>Development preview</strong>
                        <span>
                            Email delivery is not connected yet. Use the button below to preview the next step.
                        </span>
                    </div>

                    <button className="auth-submit" onClick={handleVerification}>
                        Continue to workspace setup
                        <ArrowRight size={17} />
                    </button>

                    <button className="auth-back-link" onClick={() => goTo("/register")}>
                        <ArrowLeft size={15} /> Back to registration
                    </button>

                    {renderFooter()}
                </div>
            </div>
        );
    }

    if (mode === "onboarding") {
        return (
            <div className="auth-page auth-centered-page">
                <div className="auth-onboarding-card">
                    {renderBrand()}

                    <div className="auth-step-indicator">
                        <span className="complete"><Check size={13} /></span>
                        <span className="active">2</span>
                        <span className="inactive">3</span>
                    </div>

                    <div className="auth-heading">
                        <span className="auth-eyebrow">YOUR BUSINESS</span>
                        <h1>Let's set up your workspace.</h1>
                        <p>Tell us a little about your business. You can change these details later.</p>
                    </div>

                    <form className="auth-form" onSubmit={handleOnboarding}>
                        <label className="auth-field">
                            <span>Business or workspace name</span>
                            <div className="auth-input-wrap">
                                <Store size={17} />
                                <input
                                    value={businessName}
                                    onChange={(event) => setBusinessName(event.target.value)}
                                    placeholder="e.g. The Beauty Studio"
                                    required
                                />
                            </div>
                        </label>

                        <label className="auth-field">
                            <span>What best describes your business?</span>
                            <select
                                value={businessType}
                                onChange={(event) => setBusinessType(event.target.value)}
                            >
                                <option>Online store</option>
                                <option>Beauty and skincare</option>
                                <option>Fashion and accessories</option>
                                <option>Food and beverages</option>
                                <option>Digital products</option>
                                <option>Reseller</option>
                                <option>Creator or influencer</option>
                                <option>Other</option>
                            </select>
                        </label>

                        <div className="auth-two-column">
                            <label className="auth-field">
                                <span>Country</span>
                                <select
                                    value={country}
                                    onChange={(event) => {
                                        setCountry(event.target.value);
                                        setCurrency(event.target.value === "South Africa" ? "ZAR" : "USD");
                                    }}
                                >
                                    <option>South Africa</option>
                                    <option>Botswana</option>
                                    <option>Namibia</option>
                                    <option>United Kingdom</option>
                                    <option>United States</option>
                                    <option>Other</option>
                                </select>
                            </label>

                            <label className="auth-field">
                                <span>Currency</span>
                                <select
                                    value={currency}
                                    onChange={(event) => setCurrency(event.target.value)}
                                >
                                    <option value="ZAR">ZAR — Rand</option>
                                    <option value="BWP">BWP — Pula</option>
                                    <option value="NAD">NAD — Dollar</option>
                                    <option value="GBP">GBP — Pound</option>
                                    <option value="USD">USD — Dollar</option>
                                    <option value="EUR">EUR — Euro</option>
                                </select>
                            </label>
                        </div>

                        {error && <div className="auth-error">{error}</div>}

                        <button className="auth-submit" type="submit">
                            Create workspace
                            <ArrowRight size={17} />
                        </button>
                    </form>

                    <button className="auth-back-link" onClick={() => goTo("/workspaces")}>
                        I'll do this later
                    </button>
                </div>
            </div>
        );
    }

    if (mode === "workspaces") {
        return (
            <div className="auth-page auth-centered-page">
                <div className="auth-workspace-card">
                    {renderBrand()}

                    <div className="auth-heading">
                        <span className="auth-eyebrow">YOUR WORKSPACES</span>
                        <h1>Where are we selling today?</h1>
                        <p>Choose a workspace to continue to leedie.</p>
                    </div>

                    <div className="auth-workspace-list">
                        {workspaces.map((workspace) => (
                            <button
                                key={workspace.id}
                                className={`auth-workspace-option ${selectedWorkspace === workspace.id ? "selected" : ""}`}
                                onClick={() => {
                                    setSelectedWorkspace(workspace.id);
                                    setError("");
                                }}
                            >
                                <span className="auth-workspace-avatar">{workspace.initials}</span>
                                <span className="auth-workspace-copy">
                                    <strong>{workspace.name}</strong>
                                    <small>{workspace.type}</small>
                                </span>
                                <span className="auth-workspace-radio">
                                    {selectedWorkspace === workspace.id && <Check size={14} />}
                                </span>
                            </button>
                        ))}
                    </div>

                    {error && <div className="auth-error">{error}</div>}

                    <button className="auth-submit" onClick={handleWorkspaceContinue}>
                        Continue
                        <ArrowRight size={17} />
                    </button>

                    <button className="auth-create-workspace" onClick={handleCreateWorkspace}>
                        <Plus size={16} /> Create another workspace
                    </button>

                    <button className="auth-back-link" onClick={handleLogout}>
                        Sign out
                    </button>
                </div>
            </div>
        );
    }

    return null;
}

function AuthVisual() {
    return (
        <aside className="auth-visual">
            <div className="auth-visual-content">
                <div className="auth-visual-orbit auth-orbit-one" />
                <div className="auth-visual-orbit auth-orbit-two" />

                <div className="auth-visual-copy">
                    <span className="auth-visual-kicker">
                        <MessageCircle size={14} /> SOCIAL COMMERCE, SIMPLIFIED
                    </span>
                    <h2>Every conversation is an opportunity.</h2>
                    <p>
                        Bring your messages, customers and sales together.
                        Spend less time keeping up and more time growing.
                    </p>
                </div>

                <div className="auth-visual-card">
                    <div className="auth-visual-card-top">
                        <span className="auth-visual-dot" />
                        <span>NEW CUSTOMER MESSAGE</span>
                    </div>
                    <div className="auth-visual-message">
                        Hey! Is the skincare set still available?
                    </div>
                    <div className="auth-visual-response">
                        <span>leedie</span>
                        Absolutely! Let me help you with that.
                    </div>
                    <div className="auth-visual-sale">
                        <span className="auth-visual-sale-icon"><Check size={15} /></span>
                        <span>
                            <strong>New sale opportunity</strong>
                            <small>From hello to sold.</small>
                        </span>
                        <strong>R450</strong>
                    </div>
                </div>
            </div>

            <div className="auth-visual-bottom">
                <span>CHAT. SELL. REPEAT.</span>
                <span>leedie</span>
            </div>
        </aside>
    );
}
