"use client";

import { useState } from "react";
import {
    Bell,
    Building2,
    Check,
    ChevronRight,
    CreditCard,
    Globe,
    MessageCircle,
    Plus,
    Shield,
    Smartphone,
    Trash2,
    Users,
    X,
} from "lucide-react";

type SettingsTab = "General" | "Team" | "WhatsApp" | "Billing";

type TeamMember = {
    id: number;
    name: string;
    email: string;
    role: "Owner" | "Admin" | "Agent";
    status: "Active" | "Pending";
};

const initialMembers: TeamMember[] = [
    { id: 1, name: "You", email: "you@example.com", role: "Owner", status: "Active" },
    { id: 2, name: "Sarah Nkosi", email: "sarah@example.com", role: "Admin", status: "Active" },
    { id: 3, name: "Lerato Phiri", email: "lerato@example.com", role: "Agent", status: "Active" },
];

export default function Settings() {
    const [activeTab, setActiveTab] = useState<SettingsTab>("General");
    const [workspaceName, setWorkspaceName] = useState("My Business");
    const [businessEmail, setBusinessEmail] = useState("hello@mybusiness.co.za");
    const [businessPhone, setBusinessPhone] = useState("+27 82 123 4567");
    const [currency, setCurrency] = useState("ZAR");
    const [timezone, setTimezone] = useState("Africa/Johannesburg");
    const [saved, setSaved] = useState(false);

    const [members, setMembers] = useState<TeamMember[]>(initialMembers);
    const [showInvite, setShowInvite] = useState(false);
    const [inviteName, setInviteName] = useState("");
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteRole, setInviteRole] = useState<"Admin" | "Agent">("Agent");

    const [whatsappNumber, setWhatsappNumber] = useState("");
    const [notifications, setNotifications] = useState({
        newMessages: true,
        newOrders: true,
        paymentUpdates: true,
        dailySummary: false,
        marketing: false,
    });

    const [plan] = useState("Starter");
    const [showCancel, setShowCancel] = useState(false);

    const tabs: { label: SettingsTab; icon: typeof Building2; description: string }[] = [
        { label: "General", icon: Building2, description: "Business profile and preferences" },
        { label: "Team", icon: Users, description: "Manage your people and access" },
        { label: "WhatsApp", icon: MessageCircle, description: "Connect your business number" },
        { label: "Billing", icon: CreditCard, description: "Plan and payment details" },
    ];

    const saveSettings = () => {
        setSaved(true);
        window.setTimeout(() => setSaved(false), 2500);
    };

    const inviteMember = () => {
        if (!inviteName.trim() || !inviteEmail.trim()) return;

        setMembers((current) => [
            ...current,
            {
                id: Date.now(),
                name: inviteName.trim(),
                email: inviteEmail.trim(),
                role: inviteRole,
                status: "Pending",
            },
        ]);

        setInviteName("");
        setInviteEmail("");
        setInviteRole("Agent");
        setShowInvite(false);
    };

    const removeMember = (id: number) => {
        setMembers((current) => current.filter((member) => member.id !== id));
    };

    const toggleNotification = (key: keyof typeof notifications) => {
        setNotifications((current) => ({
            ...current,
            [key]: !current[key],
        }));
    };

    return (
        <div className="settings-page">
            <div className="settings-header">
                <div>
                    <div className="settings-eyebrow">WORKSPACE</div>
                    <h1>Settings</h1>
                    <p>Manage your business, team and workspace preferences.</p>
                </div>
            </div>

            <div className="settings-layout">
                <aside className="settings-navigation">
                    {tabs.map(({ label, icon: Icon, description }) => (
                        <button
                            key={label}
                            className={`settings-nav-item ${activeTab === label ? "active" : ""}`}
                            onClick={() => setActiveTab(label)}
                        >
                            <span className="settings-nav-icon">
                                <Icon size={18} />
                            </span>
                            <span className="settings-nav-copy">
                                <strong>{label}</strong>
                                <small>{description}</small>
                            </span>
                            <ChevronRight size={16} className="settings-nav-arrow" />
                        </button>
                    ))}
                </aside>

                <main className="settings-content">
                    {activeTab === "General" && (
                        <section>
                            <div className="settings-section-heading">
                                <div>
                                    <h2>Business profile</h2>
                                    <p>Keep your workspace details up to date.</p>
                                </div>
                            </div>

                            <div className="settings-card">
                                <div className="settings-card-heading">
                                    <div className="settings-avatar">M</div>
                                    <div>
                                        <strong>{workspaceName || "Your business"}</strong>
                                        <p>Your leedie workspace</p>
                                    </div>
                                    <span className="settings-plan-badge">Active workspace</span>
                                </div>

                                <div className="settings-form-grid">
                                    <label className="settings-field">
                                        <span>Business name</span>
                                        <input
                                            value={workspaceName}
                                            onChange={(event) => setWorkspaceName(event.target.value)}
                                            placeholder="Your business name"
                                        />
                                    </label>

                                    <label className="settings-field">
                                        <span>Business email</span>
                                        <input
                                            type="email"
                                            value={businessEmail}
                                            onChange={(event) => setBusinessEmail(event.target.value)}
                                            placeholder="hello@business.co.za"
                                        />
                                    </label>

                                    <label className="settings-field">
                                        <span>Business phone</span>
                                        <input
                                            value={businessPhone}
                                            onChange={(event) => setBusinessPhone(event.target.value)}
                                            placeholder="+27"
                                        />
                                    </label>

                                    <label className="settings-field">
                                        <span>Currency</span>
                                        <select value={currency} onChange={(event) => setCurrency(event.target.value)}>
                                            <option value="ZAR">South African Rand (ZAR)</option>
                                            <option value="USD">US Dollar (USD)</option>
                                            <option value="GBP">British Pound (GBP)</option>
                                            <option value="EUR">Euro (EUR)</option>
                                        </select>
                                    </label>

                                    <label className="settings-field settings-field-full">
                                        <span>Timezone</span>
                                        <select value={timezone} onChange={(event) => setTimezone(event.target.value)}>
                                            <option value="Africa/Johannesburg">Africa/Johannesburg (GMT+2)</option>
                                            <option value="Europe/London">Europe/London</option>
                                            <option value="America/New_York">America/New York</option>
                                        </select>
                                    </label>
                                </div>
                            </div>

                            <div className="settings-section-heading settings-heading-spaced">
                                <div>
                                    <h2>Notifications</h2>
                                    <p>Choose which updates you want to receive.</p>
                                </div>
                            </div>

                            <div className="settings-card settings-notifications">
                                {(
                                    [
                                        ["newMessages", "New messages", "When a customer sends you a message."],
                                        ["newOrders", "New orders", "When a request becomes a confirmed order."],
                                        ["paymentUpdates", "Payment updates", "When payment evidence is submitted or reviewed."],
                                        ["dailySummary", "Daily summary", "A daily overview of your business activity."],
                                        ["marketing", "Product updates", "News, tips and updates from leedie."],
                                    ] as const
                                ).map(([key, title, description]) => (
                                    <div className="settings-notification-row" key={key}>
                                        <div>
                                            <strong>{title}</strong>
                                            <p>{description}</p>
                                        </div>
                                        <button
                                            type="button"
                                            role="switch"
                                            aria-checked={notifications[key]}
                                            className={`settings-switch ${notifications[key] ? "on" : ""}`}
                                            onClick={() => toggleNotification(key)}
                                        >
                                            <span />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {activeTab === "Team" && (
                        <section>
                            <div className="settings-section-heading">
                                <div>
                                    <h2>Your team</h2>
                                    <p>Invite people and control what they can access.</p>
                                </div>
                                <button className="settings-primary-button" onClick={() => setShowInvite(true)}>
                                    <Plus size={16} /> Invite member
                                </button>
                            </div>

                            <div className="settings-stat-row">
                                <div className="settings-stat-card">
                                    <span>Team members</span>
                                    <strong>{members.length}</strong>
                                </div>
                                <div className="settings-stat-card">
                                    <span>Active members</span>
                                    <strong>{members.filter((member) => member.status === "Active").length}</strong>
                                </div>
                                <div className="settings-stat-card">
                                    <span>Pending invites</span>
                                    <strong>{members.filter((member) => member.status === "Pending").length}</strong>
                                </div>
                            </div>

                            <div className="settings-card settings-team-card">
                                <div className="settings-table-heading">
                                    <strong>Members</strong>
                                    <span>{members.length} people</span>
                                </div>

                                {members.map((member) => (
                                    <div className="settings-member-row" key={member.id}>
                                        <div className="settings-member-avatar">
                                            {member.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="settings-member-details">
                                            <strong>{member.name}</strong>
                                            <span>{member.email}</span>
                                        </div>
                                        <span className={`settings-status ${member.status.toLowerCase()}`}>
                                            {member.status}
                                        </span>
                                        <select
                                            aria-label={`Role for ${member.name}`}
                                            value={member.role}
                                            disabled={member.role === "Owner"}
                                            onChange={(event) =>
                                                setMembers((current) =>
                                                    current.map((item) =>
                                                        item.id === member.id
                                                            ? { ...item, role: event.target.value as TeamMember["role"] }
                                                            : item
                                                    )
                                                )
                                            }
                                        >
                                            <option value="Owner">Owner</option>
                                            <option value="Admin">Admin</option>
                                            <option value="Agent">Agent</option>
                                        </select>
                                        {member.role !== "Owner" && (
                                            <button
                                                className="settings-icon-button settings-remove-button"
                                                title="Remove member"
                                                onClick={() => removeMember(member.id)}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="settings-info-panel">
                                <Shield size={19} />
                                <div>
                                    <strong>Access and permissions</strong>
                                    <p>
                                        Owners have full access. Admins can manage workspace settings.
                                        Agents can work with conversations and customer requests.
                                    </p>
                                </div>
                            </div>
                        </section>
                    )}

                    {activeTab === "WhatsApp" && (
                        <section>
                            <div className="settings-section-heading">
                                <div>
                                    <h2>WhatsApp connection</h2>
                                    <p>Connect the number your customers use to reach your business.</p>
                                </div>
                            </div>

                            <div className="settings-whatsapp-hero">
                                <div className="settings-whatsapp-icon">
                                    <MessageCircle size={27} />
                                </div>
                                <div>
                                    <span className="settings-connection-status">
                                        <span className="settings-status-dot" />
                                        Not connected
                                    </span>
                                    <h3>Bring your conversations into leedie.</h3>
                                    <p>
                                        Connect through the WhatsApp Business Platform to manage
                                        customer conversations, requests and sales in one place.
                                    </p>
                                </div>
                            </div>

                            <div className="settings-card">
                                <div className="settings-card-title">
                                    <Smartphone size={19} />
                                    <div>
                                        <strong>Business number</strong>
                                        <p>Enter the number you intend to connect.</p>
                                    </div>
                                </div>

                                <label className="settings-field settings-field-spaced">
                                    <span>WhatsApp phone number</span>
                                    <input
                                        value={whatsappNumber}
                                        onChange={(event) => setWhatsappNumber(event.target.value)}
                                        placeholder="+27 82 123 4567"
                                    />
                                    <small>Include your country code.</small>
                                </label>

                                <button
                                    className="settings-primary-button settings-connect-button"
                                    disabled={!whatsappNumber.trim()}
                                    onClick={() => alert("WhatsApp connection setup will be enabled when the backend integration is implemented.")}
                                >
                                    Continue to connection setup
                                    <ChevronRight size={16} />
                                </button>
                                <p className="settings-demo-note">
                                    Connection setup is not active yet. No messages will be sent or received from this screen.
                                </p>
                            </div>

                            <div className="settings-info-panel">
                                <Shield size={19} />
                                <div>
                                    <strong>About connecting WhatsApp</strong>
                                    <p>
                                        leedie will use the official WhatsApp Business Platform.
                                        Your production number should only be connected after the
                                        onboarding and number-migration requirements have been reviewed.
                                    </p>
                                </div>
                            </div>
                        </section>
                    )}

                    {activeTab === "Billing" && (
                        <section>
                            <div className="settings-section-heading">
                                <div>
                                    <h2>Plan and billing</h2>
                                    <p>Manage your subscription and billing information.</p>
                                </div>
                            </div>

                            <div className="settings-billing-hero">
                                <div>
                                    <span className="settings-billing-label">CURRENT PLAN</span>
                                    <h2>{plan}</h2>
                                    <p>Your workspace is currently on the {plan} plan.</p>
                                </div>
                                <span className="settings-plan-badge">Demo plan</span>
                            </div>

                            <div className="settings-card settings-plan-details">
                                <div className="settings-plan-row">
                                    <div>
                                        <strong>Subscription</strong>
                                        <p>Plan and usage information</p>
                                    </div>
                                    <span className="settings-status active">Active</span>
                                </div>
                                <div className="settings-plan-row">
                                    <div>
                                        <strong>Billing cycle</strong>
                                        <p>No billing cycle configured</p>
                                    </div>
                                    <span className="settings-muted-value">—</span>
                                </div>
                                <div className="settings-plan-row">
                                    <div>
                                        <strong>Next payment</strong>
                                        <p>Payment details will appear here</p>
                                    </div>
                                    <span className="settings-muted-value">—</span>
                                </div>
                            </div>

                            <div className="settings-section-heading settings-heading-spaced">
                                <div>
                                    <h2>Payment method</h2>
                                    <p>Your saved billing methods will appear here.</p>
                                </div>
                            </div>

                            <div className="settings-card settings-payment-method">
                                <div className="settings-payment-icon">
                                    <CreditCard size={21} />
                                </div>
                                <div>
                                    <strong>No payment method added</strong>
                                    <p>Billing setup will be available when subscriptions are enabled.</p>
                                </div>
                            </div>

                            <div className="settings-info-panel">
                                <Globe size={19} />
                                <div>
                                    <strong>Billing in South Africa</strong>
                                    <p>
                                        Subscription pricing, invoices and supported payment methods
                                        will be configured when the billing integration is implemented.
                                    </p>
                                </div>
                            </div>

                            <button className="settings-text-button" onClick={() => setShowCancel(true)}>
                                Manage subscription
                                <ChevronRight size={16} />
                            </button>
                        </section>
                    )}

                    {activeTab === "General" && (
                        <div className="settings-save-row">
                            {saved && (
                                <span className="settings-saved-message">
                                    <Check size={15} /> Changes saved
                                </span>
                            )}
                            <button className="settings-primary-button" onClick={saveSettings}>
                                Save changes
                            </button>
                        </div>
                    )}
                </main>
            </div>

            {showInvite && (
                <div className="settings-overlay" onMouseDown={() => setShowInvite(false)}>
                    <aside className="settings-drawer" onMouseDown={(event) => event.stopPropagation()}>
                        <div className="settings-drawer-header">
                            <div>
                                <span>WORKSPACE</span>
                                <h2>Invite a team member</h2>
                            </div>
                            <button className="settings-icon-button" onClick={() => setShowInvite(false)}>
                                <X size={19} />
                            </button>
                        </div>

                        <div className="settings-drawer-body">
                            <label className="settings-field">
                                <span>Full name</span>
                                <input
                                    value={inviteName}
                                    onChange={(event) => setInviteName(event.target.value)}
                                    placeholder="e.g. Thandi Mokoena"
                                />
                            </label>
                            <label className="settings-field">
                                <span>Email address</span>
                                <input
                                    type="email"
                                    value={inviteEmail}
                                    onChange={(event) => setInviteEmail(event.target.value)}
                                    placeholder="name@example.com"
                                />
                            </label>
                            <label className="settings-field">
                                <span>Role</span>
                                <select value={inviteRole} onChange={(event) => setInviteRole(event.target.value as "Admin" | "Agent")}>
                                    <option value="Agent">Agent</option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </label>

                            <div className="settings-info-panel">
                                <Users size={18} />
                                <div>
                                    <strong>{inviteRole} access</strong>
                                    <p>
                                        {inviteRole === "Admin"
                                            ? "Can manage workspace settings, team members and business operations."
                                            : "Can manage conversations, customers and sales activity."}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="settings-drawer-footer">
                            <button className="settings-secondary-button" onClick={() => setShowInvite(false)}>
                                Cancel
                            </button>
                            <button
                                className="settings-primary-button"
                                disabled={!inviteName.trim() || !inviteEmail.trim()}
                                onClick={inviteMember}
                            >
                                Send invitation
                            </button>
                        </div>
                    </aside>
                </div>
            )}

            {showCancel && (
                <div className="settings-overlay" onMouseDown={() => setShowCancel(false)}>
                    <div className="settings-confirm-dialog" onMouseDown={(event) => event.stopPropagation()}>
                        <div className="settings-confirm-icon">
                            <Bell size={22} />
                        </div>
                        <h3>Subscription management</h3>
                        <p>
                            Subscription management will be available once leedie billing is connected.
                            No subscription changes have been made.
                        </p>
                        <button className="settings-primary-button" onClick={() => setShowCancel(false)}>
                            Got it
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
