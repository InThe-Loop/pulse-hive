"use client";

import { useState } from "react";
import {
    ArrowUpRight,
    Bell,
    Building2,
    Check,
    CheckCircle2,
    ChevronRight,
    Clock3,
    CreditCard,
    ExternalLink,
    Globe,
    MessageCircle,
    MoreHorizontal,
    Plus,
    RefreshCw,
    Shield,
    ShieldCheck,
    Smartphone,
    Trash2,
    Unplug,
    Users,
    UserRound,
    Mail,
    X,
} from "lucide-react";

import {
    Button,
    FormField,
    IconButton,
    SelectField,
    SideDrawer,
    StatusBadge,
} from "@/components/ui";

import { Avatar, AvatarPicker } from "@pulsehive/avatar";

export type SettingsTab =
    | "General"
    | "Profile"
    | "Team"
    | "Channels"
    | "Notifications"
    | "Billing";

type ChannelStatus = "connected" | "disconnected";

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

const roleDescriptions: Record<TeamMember["role"], string> = {
    Owner: "Full control of the workspace, team, products, billing and business settings.",
    Admin: "Manage workspace settings, team members and day-to-day business operations.",
    Agent: "Work with customer conversations, assist customers and process orders.",
};

const permissionMatrix = [
    { area: "Workspace settings", owner: "Full access", admin: "Manage", agent: "No access" },
    { area: "Team members", owner: "Full access", admin: "Manage", agent: "No access" },
    { area: "Inbox & conversations", owner: "Full access", admin: "Full access", agent: "Work with conversations" },
    { area: "Customers", owner: "Full access", admin: "Full access", agent: "View & assist" },
    { area: "Orders", owner: "Full access", admin: "Full access", agent: "View & process" },
    { area: "Payments", owner: "Full access", admin: "Full access", agent: "No access" },
    { area: "Products & sales", owner: "Full access", admin: "Manage", agent: "No access" },
    { area: "Billing & subscription", owner: "Full access", admin: "No access", agent: "No access" },
];

type SettingsProps = {
    initialTab?: SettingsTab;
    onTabChange?: (tab: SettingsTab) => void;
    onProfileNameChange?: (name: string) => void;
};

const PROFILE_AVATAR_STORAGE_KEY = "leedie_profile_avatar";

export default function Settings({
    initialTab = "General",
    onTabChange,
    onProfileNameChange,
}: SettingsProps) {
    const [activeTab, setActiveTab] = useState<SettingsTab>(initialTab);
    const [workspaceName, setWorkspaceName] = useState("My Business");
    const [businessEmail, setBusinessEmail] = useState("hello@mybusiness.co.za");
    const [businessPhone, setBusinessPhone] = useState("+27 82 123 4567");
    const [currency, setCurrency] = useState("ZAR");
    const [timezone, setTimezone] = useState("Africa/Johannesburg");
    const [saved, setSaved] = useState(false);

    const [profileName, setProfileName] = useState("Daniel Mathebula");
    const [profileEmail, setProfileEmail] = useState("");
    const [profilePhone, setProfilePhone] = useState("");
    const [profileSaved, setProfileSaved] = useState(false);
    const [profileAvatarId, setProfileAvatarId] = useState<string | null>(() => {
        if (typeof window === "undefined") {
            return null;
        }

        return window.localStorage.getItem(PROFILE_AVATAR_STORAGE_KEY);
    });
    const [showAvatarPicker, setShowAvatarPicker] = useState(false);

    const [members, setMembers] = useState<TeamMember[]>(initialMembers);
    const [showInvite, setShowInvite] = useState(false);
    const [inviteName, setInviteName] = useState("");
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteRole, setInviteRole] = useState<"Admin" | "Agent">("Agent");

    const [channelStatus, setChannelStatus] = useState<ChannelStatus>("connected");
    const [showDisconnect, setShowDisconnect] = useState(false);
    const [showConnect, setShowConnect] = useState(false);
    const [lastChannelAction, setLastChannelAction] = useState(
        "Connected on 12 November 2026"
    );

    const [notifications, setNotifications] = useState({
        newMessages: true,
        newOrders: true,
        paymentUpdates: true,
        dailySummary: false,
        marketing: false,
    });

    const [plan, setPlan] = useState("Starter");
    const [subscriptionActive, setSubscriptionActive] = useState(true);
    const [showCancel, setShowCancel] = useState(false);

    const billingPlans = [
        {
            name: "Starter",
            price: 199,
            conversations: 500,
            orders: 100,
            seats: 2,
            description: "The essentials to get your business moving.",
        },
        {
            name: "Growth",
            price: 499,
            conversations: 5000,
            orders: 1000,
            seats: 5,
            description: "More room to grow your customer relationships.",
        },
        {
            name: "Pro",
            price: 999,
            conversations: 15000,
            orders: 5000,
            seats: 15,
            description: "More capacity for busy, growing teams.",
        },
    ];

    const currentPlan =
        billingPlans.find((item) => item.name === plan) ?? billingPlans[0];

    const tabs: {
        label: SettingsTab;
        icon: typeof Building2;
        description: string;
    }[] = [
        { label: "General", icon: Building2, description: "Business profile and preferences" },
        { label: "Profile", icon: UserRound, description: "Your personal and account details" },
        { label: "Team", icon: Users, description: "Manage your people and access" },
        { label: "Channels", icon: MessageCircle, description: "Connect your sales channels" },
        { label: "Notifications", icon: Bell, description: "Choose which updates you receive" },
        { label: "Billing", icon: CreditCard, description: "Plan and payment details" },
    ];

    const changeTab = (tab: SettingsTab) => {
        setActiveTab(tab);
        onTabChange?.(tab);
    };

    const changeProfileAvatar = (avatarId: string) => {
        setProfileAvatarId(avatarId);
        window.localStorage.setItem(PROFILE_AVATAR_STORAGE_KEY, avatarId);
        setShowAvatarPicker(false);
    };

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
        setMembers((current) =>
            current.filter((member) => member.id !== id)
        );
    };

    const toggleNotification = (key: keyof typeof notifications) => {
        setNotifications((current) => ({
            ...current,
            [key]: !current[key],
        }));
    };

    const connectWhatsApp = () => {
        setChannelStatus("connected");
        setLastChannelAction("Connected just now");
        setShowConnect(false);
    };

    const disconnectWhatsApp = () => {
        setChannelStatus("disconnected");
        setLastChannelAction("Disconnected just now");
        setShowDisconnect(false);
    };

    const reconnectWhatsApp = () => {
        setChannelStatus("connected");
        setLastChannelAction("Reconnected just now");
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
                            onClick={() => changeTab(label)}
                        >
                            <span className="settings-nav-icon">
                                <Icon size={18} />
                            </span>
                            <span className="settings-nav-copy">
                                <strong>{label}</strong>
                                <small>{description}</small>
                            </span>
                            <ChevronRight
                                size={16}
                                className="settings-nav-arrow"
                            />
                        </button>
                    ))}
                </aside>

                <main className="settings-content">
                    {activeTab === "General" && (
                        <section className="settings-general">
                            <div className="settings-section-heading">
                                <div>
                                    <h2>Business profile</h2>
                                    <p>
                                        Keep your workspace details and business preferences up to date.
                                    </p>
                                </div>
                            </div>

                            <div className="settings-general-overview">
                                <div className="settings-general-overview-card">
                                    <span className="settings-general-overview-icon">
                                        <Users size={17} />
                                    </span>
                                    <div>
                                        <span>Workspace members</span>
                                        <strong>{members.length}</strong>
                                    </div>
                                    <small>
                                        {members.filter((member) => member.status === "Active").length} active
                                    </small>
                                </div>

                                <div className="settings-general-overview-card">
                                    <span className="settings-general-overview-icon">
                                        <MessageCircle size={17} />
                                    </span>
                                    <div>
                                        <span>Connected channels</span>
                                        <strong>
                                            {channelStatus === "connected" ? "1" : "0"}
                                        </strong>
                                    </div>
                                    <small>
                                        {channelStatus === "connected"
                                            ? "WhatsApp Business"
                                            : "No channels connected"}
                                    </small>
                                </div>

                                <div className="settings-general-overview-card">
                                    <span className="settings-general-overview-icon">
                                        <CreditCard size={17} />
                                    </span>
                                    <div>
                                        <span>Current plan</span>
                                        <strong>{plan}</strong>
                                    </div>
                                    <small>
                                        {subscriptionActive
                                            ? "Subscription active"
                                            : "Subscription cancelled"}
                                    </small>
                                </div>
                            </div>

                            <div className="settings-card">
                                <div className="settings-card-heading">
                                    <div className="settings-avatar">
                                        {workspaceName.trim().charAt(0).toUpperCase() || "M"}
                                    </div>
                                    <div>
                                        <strong>{workspaceName || "Your business"}</strong>
                                        <p>Your leedie workspace</p>
                                    </div>
                                    <StatusBadge label="Active workspace" tone="active" />
                                </div>

                                <div className="settings-form-grid">
                                    <FormField className="settings-field" label="Business name">
                                        <input
                                            value={workspaceName}
                                            onChange={(event) =>
                                                setWorkspaceName(event.target.value)
                                            }
                                            placeholder="Your business name"
                                        />
                                    </FormField>

                                    <FormField className="settings-field" label="Business email">
                                        <input
                                            type="email"
                                            value={businessEmail}
                                            onChange={(event) =>
                                                setBusinessEmail(event.target.value)
                                            }
                                            placeholder="hello@business.co.za"
                                        />
                                    </FormField>

                                    <FormField className="settings-field" label="Business phone">
                                        <input
                                            value={businessPhone}
                                            onChange={(event) =>
                                                setBusinessPhone(event.target.value)
                                            }
                                            placeholder="+27"
                                        />
                                    </FormField>

                                    <FormField className="settings-field" label="Currency">
                                        <SelectField
                                            value={currency}
                                            onChange={(event) =>
                                                setCurrency(event.target.value)
                                            }
                                        >
                                            <option value="ZAR">South African Rand (ZAR)</option>
                                            <option value="USD">US Dollar (USD)</option>
                                            <option value="GBP">British Pound (GBP)</option>
                                            <option value="EUR">Euro (EUR)</option>
                                        </SelectField>
                                    </FormField>

                                    <FormField className="settings-field settings-field-full" label="Timezone">
                                        <SelectField
                                            value={timezone}
                                            onChange={(event) =>
                                                setTimezone(event.target.value)
                                            }
                                        >
                                            <option value="Africa/Johannesburg">
                                                Africa/Johannesburg (GMT+2)
                                            </option>
                                            <option value="Europe/London">Europe/London</option>
                                            <option value="America/New_York">
                                                America/New York
                                            </option>
                                        </SelectField>
                                        <small>
                                            Used for displaying activity times and scheduling workspace updates.
                                        </small>
                                    </FormField>
                                </div>
                            </div>

                            <div className="settings-save-row">
                                {saved && (
                                    <span className="settings-saved-message">
                                        <Check size={15} /> Changes saved
                                    </span>
                                )}
                                <Button
                                    variant="primary"
                                    onClick={saveSettings}
                                 type="button">
                                    Save changes
                                </Button>
                            </div>

                            <div className="settings-general-lower-grid">
                                <div>
                                    <div className="settings-section-heading settings-heading-spaced">
                                        <div>
                                            <h2>Workspace details</h2>
                                            <p>A quick snapshot of your leedie workspace.</p>
                                        </div>
                                    </div>

                                    <div className="settings-card settings-workspace-details">
                                        <div className="settings-detail-row">
                                            <span>Workspace name</span>
                                            <strong>{workspaceName || "My Business"}</strong>
                                        </div>
                                        <div className="settings-detail-row">
                                            <span>Workspace status</span>
                                            <strong>
                                                <StatusBadge label="Active" tone="active" />
                                            </strong>
                                        </div>
                                        <div className="settings-detail-row">
                                            <span>Default currency</span>
                                            <strong>{currency}</strong>
                                        </div>
                                        <div className="settings-detail-row">
                                            <span>Timezone</span>
                                            <strong>{timezone}</strong>
                                        </div>
                                        <div className="settings-detail-row">
                                            <span>Workspace created</span>
                                            <strong>12 November 2026</strong>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <div className="settings-section-heading settings-heading-spaced">
                                        <div>
                                            <h2>Recent activity</h2>
                                            <p>Recent updates from your workspace.</p>
                                        </div>
                                    </div>

                                    <div className="settings-card settings-activity-card">
                                        <div className="settings-activity-item">
                                            <span className="settings-activity-icon">
                                                <CheckCircle2 size={15} />
                                            </span>
                                            <div>
                                                <strong>WhatsApp Business connected</strong>
                                                <span>Channel setup completed</span>
                                                <small>12 Nov 2026 · 10:42</small>
                                            </div>
                                        </div>

                                        <div className="settings-activity-item">
                                            <span className="settings-activity-icon">
                                                <Users size={15} />
                                            </span>
                                            <div>
                                                <strong>Team member added</strong>
                                                <span>Sarah Nkosi joined the workspace</span>
                                                <small>14 Nov 2026 · 09:18</small>
                                            </div>
                                        </div>

                                        <div className="settings-activity-item">
                                            <span className="settings-activity-icon">
                                                <ShieldCheck size={15} />
                                            </span>
                                            <div>
                                                <strong>Workspace settings reviewed</strong>
                                                <span>Business preferences are up to date</span>
                                                <small>18 Nov 2026 · 14:06</small>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="settings-info-panel">
                                <Globe size={19} />
                                <div>
                                    <strong>Workspace preferences</strong>
                                    <p>
                                        Set the currency and timezone used across your workspace.
                                    </p>
                                </div>
                            </div>
                        </section>
                    )}

                    {activeTab === "Profile" && (
                        <section className="settings-profile">
                            <div className="settings-section-heading">
                                <div>
                                    <h2>My profile</h2>
                                    <p>
                                        Manage the personal details associated with your leedie account.
                                    </p>
                                </div>
                                <span className="settings-eyebrow-label">ACCOUNT DETAILS</span>
                            </div>

                            <div className="settings-card settings-profile-card">
                                <div className="settings-profile-identity">
                                    <button
                                        type="button"
                                        className="settings-profile-avatar-trigger"
                                        onClick={() => setShowAvatarPicker(true)}
                                        aria-label="Change profile avatar"
                                        title="Change avatar"
                                    >
                                        <Avatar
                                            avatarId={profileAvatarId}
                                            name={profileName || "Your profile"}
                                            size={64}
                                        />
                                        <span className="settings-profile-avatar-edit" aria-hidden="true">
                                            Edit
                                        </span>
                                    </button>

                                    <div>
                                        <strong>{profileName || "Your name"}</strong>
                                        <span>Workspace owner</span>
                                    </div>

                                    <StatusBadge label="Account owner" tone="neutral" />
                                </div>

                                <div className="settings-profile-divider" />

                                <div className="settings-profile-divider" />

                                <div className="settings-section-heading settings-profile-subheading">
                                    <div>
                                        <h3>Personal information</h3>
                                        <p>
                                            These details identify you across your workspace.
                                        </p>
                                    </div>
                                </div>

                                <div className="settings-form-grid">
                                    <FormField className="settings-field" label="Full name">
                                        <input
                                            value={profileName}
                                            onChange={(event) => {
                                                const nextName = event.target.value;
                                                setProfileName(nextName);
                                                onProfileNameChange?.(nextName);
                                            }}
                                            placeholder="Your full name"
                                            autoComplete="name"
                                        />
                                    </FormField>

                                    <FormField className="settings-field" label="Email address">
                                        <input
                                            type="email"
                                            value={profileEmail}
                                            onChange={(event) =>
                                                setProfileEmail(event.target.value)
                                            }
                                            placeholder="Your account email"
                                            autoComplete="email"
                                        />
                                        <small>Your sign-in email address.</small>
                                    </FormField>

                                    <FormField className="settings-field" label="Phone number">
                                        <input
                                            type="tel"
                                            value={profilePhone}
                                            onChange={(event) =>
                                                setProfilePhone(event.target.value)
                                            }
                                            placeholder="Add your phone number"
                                            autoComplete="tel"
                                        />
                                    </FormField>

                                    <FormField className="settings-field" label="Workspace role">
                                        <input value="Workspace owner" readOnly />
                                        <small>
                                            Your role is managed through workspace permissions.
                                        </small>
                                    </FormField>
                                </div>

                                <div className="settings-save-row settings-profile-save-row">
                                    {profileSaved && (
                                        <span className="settings-saved-message">
                                            <Check size={15} /> Profile changes saved
                                        </span>
                                    )}
                                    <Button
                                        variant="primary"
                                        onClick={() => setProfileSaved(true)}
                                     type="button">
                                        Save profile
                                    </Button>
                                </div>
                            </div>

                            {showAvatarPicker && (
                                <AvatarPicker
                                    value={profileAvatarId}
                                    onChange={changeProfileAvatar}
                                    onClose={() => setShowAvatarPicker(false)}
                                    label="Choose your avatar"
                                    size={58}
                                />
                            )}

                            <div className="settings-section-heading settings-profile-security-heading">
                                <div>
                                    <h2>Account & security</h2>
                                    <p>Review the account you use to access leedie.</p>
                                </div>
                            </div>

                            <div className="settings-card settings-profile-security">
                                <div className="settings-profile-security-row">
                                    <span className="settings-profile-security-icon">
                                        <Mail size={17} />
                                    </span>
                                    <div>
                                        <strong>Sign-in email</strong>
                                        <span>
                                            {profileEmail || "No email address added"}
                                        </span>
                                    </div>
                                    <StatusBadge label={profileEmail ? "On file" : "Add email"} tone="pending" />
                                </div>

                                <div className="settings-profile-security-row">
                                    <span className="settings-profile-security-icon">
                                        <ShieldCheck size={17} />
                                    </span>
                                    <div>
                                        <strong>Workspace access</strong>
                                        <span>
                                            Owner access with full workspace permissions
                                        </span>
                                    </div>
                                    <StatusBadge label="Active" tone="active" />
                                </div>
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
                                <Button
                                    variant="primary"
                                    onClick={() => setShowInvite(true)}
                                 type="button">
                                    <Plus size={16} /> Invite member
                                </Button>
                            </div>

                            <div className="settings-stat-row">
                                <div className="settings-stat-card">
                                    <span>Team members</span>
                                    <strong>{members.length}</strong>
                                </div>
                                <div className="settings-stat-card">
                                    <span>Active members</span>
                                    <strong>
                                        {members.filter((member) => member.status === "Active").length}
                                    </strong>
                                </div>
                                <div className="settings-stat-card">
                                    <span>Pending invites</span>
                                    <strong>
                                        {members.filter((member) => member.status === "Pending").length}
                                    </strong>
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

                                        <StatusBadge
                                            label={member.status}
                                            tone={member.status === "Active" ? "active" : "pending"}
                                        />

                                        <div className="settings-member-role">
                                            <SelectField
                                                aria-label={`Role for ${member.name}`}
                                                value={member.role}
                                                disabled={member.role === "Owner"}
                                                onChange={(event) =>
                                                    setMembers((current) =>
                                                        current.map((item) =>
                                                            item.id === member.id
                                                                ? {
                                                                    ...item,
                                                                    role: event.target.value as TeamMember["role"],
                                                                }
                                                                : item
                                                        )
                                                    )
                                                }
                                            >
                                                <option value="Owner" disabled>Owner</option>
                                                <option value="Admin">Admin</option>
                                                <option value="Agent">Agent</option>
                                            </SelectField>
                                            <span>{roleDescriptions[member.role]}</span>
                                        </div>

                                        {member.role !== "Owner" ? (
                                            <IconButton
                                                className="settings-remove-button"
                                                title="Remove member"
                                                aria-label={`Remove ${member.name}`}
                                                onClick={() => removeMember(member.id)}
                                             type="button">
                                                <Trash2 size={16} />
                                            </IconButton>
                                        ) : (
                                            <span
                                                className="settings-member-action-placeholder"
                                                aria-hidden="true"
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="settings-section-heading settings-heading-spaced settings-permissions-heading">
                                <div>
                                    <h2>Role permissions</h2>
                                    <p>
                                        See what each role can access across your workspace.
                                    </p>
                                </div>
                            </div>

                            <div className="settings-card settings-permissions-card">
                                <div className="settings-permissions-intro">
                                    <div className="settings-permissions-role">
                                        <span className="settings-role-dot owner" />
                                        <div>
                                            <strong>Owner</strong>
                                            <span>{roleDescriptions.Owner}</span>
                                        </div>
                                    </div>

                                    <div className="settings-permissions-role">
                                        <span className="settings-role-dot admin" />
                                        <div>
                                            <strong>Admin</strong>
                                            <span>{roleDescriptions.Admin}</span>
                                        </div>
                                    </div>

                                    <div className="settings-permissions-role">
                                        <span className="settings-role-dot agent" />
                                        <div>
                                            <strong>Agent</strong>
                                            <span>{roleDescriptions.Agent}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="settings-permissions-table-wrap">
                                    <table className="settings-permissions-table">
                                        <thead>
                                            <tr>
                                                <th scope="col">Workspace area</th>
                                                <th scope="col">Owner</th>
                                                <th scope="col">Admin</th>
                                                <th scope="col">Agent</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {permissionMatrix.map((permission) => (
                                                <tr key={permission.area}>
                                                    <th scope="row">{permission.area}</th>
                                                    <td>{permission.owner}</td>
                                                    <td>{permission.admin}</td>
                                                    <td>{permission.agent}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="settings-info-panel">
                                <Shield size={19} />
                                <div>
                                    <strong>Permissions overview</strong>
                                    <p>
                                        Manage the access levels available to each workspace role.
                                    </p>
                                </div>
                            </div>
                        </section>
                    )}

                    {activeTab === "Channels" && (
                        <section className="settings-channels">
                            <div className="channels-heading">
                                <div>
                                    <div className="channels-eyebrow">WORKSPACE SETTINGS</div>
                                    <h2>Channels</h2>
                                    <p>
                                        Manage the channels your business uses to connect
                                        with customers.
                                    </p>
                                </div>

                                <Button
                                    variant="primary"
                                    onClick={() => setShowConnect(true)}
                                 type="button">
                                    <Plus size={17} />
                                    Add a channel
                                </Button>
                            </div>

                            <div className="channels-summary">
                                <div className="channels-summary-icon">
                                    <MessageCircle size={19} />
                                </div>
                                <div>
                                    <strong>
                                        {channelStatus === "connected"
                                            ? "1 channel connected"
                                            : "No channels connected"}
                                    </strong>
                                    <span>
                                        {channelStatus === "connected"
                                            ? "Your workspace can receive customer conversations."
                                            : "Connect a channel to start receiving customer conversations."}
                                    </span>
                                </div>
                            </div>

                            <div className="channels-section-heading">
                                <div>
                                    <h3>Your channels</h3>
                                    <p>Communication channels for this workspace.</p>
                                </div>
                                <span className="channels-count">1 channel</span>
                            </div>

                            <section className="channel-card">
                                <div className="channel-card-top">
                                    <div className="channel-brand">
                                        <div className="channel-whatsapp-icon">
                                            <MessageCircle size={25} />
                                        </div>
                                        <div>
                                            <div className="channel-name-row">
                                                <h4>WhatsApp Business</h4>
                                                <span className="channel-recommended">
                                                    Recommended
                                                </span>
                                            </div>
                                            <p>Customer messaging</p>
                                        </div>
                                    </div>

                                    <IconButton
                                        
                                        aria-label="WhatsApp channel options"
                                        onClick={() =>
                                            channelStatus === "connected"
                                                ? setShowDisconnect(true)
                                                : setShowConnect(true)
                                        }
                                     type="button">
                                        <MoreHorizontal size={20} />
                                    </IconButton>
                                </div>

                                <div className="channel-card-divider" />

                                {channelStatus === "connected" ? (
                                    <>
                                        <div className="channel-connection-row">
                                            <div className="channel-connection-status">
                                                <span className="channel-status-dot connected" />
                                                <span>Connected</span>
                                            </div>
                                            <span className="channel-updated">
                                                <CheckCircle2 size={14} />
                                                {lastChannelAction}
                                            </span>
                                        </div>

                                        <div className="channel-details">
                                            <div className="channel-detail">
                                                <span className="channel-detail-icon">
                                                    <Smartphone size={17} />
                                                </span>
                                                <div>
                                                    <span>Business number</span>
                                                    <strong>+27 00 000 0000</strong>
                                                </div>
                                            </div>

                                            <div className="channel-detail">
                                                <span className="channel-detail-icon">
                                                    <ShieldCheck size={17} />
                                                </span>
                                                <div>
                                                    <span>Connection type</span>
                                                    <strong>WhatsApp Business</strong>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="channel-card-footer">
                                            <div className="channel-footer-note">
                                                <Check size={15} />
                                                <span>
                                                    This channel is ready to receive messages.
                                                </span>
                                            </div>

                                            <Button
                                                variant="ghost" size="small"
                                                onClick={() => setShowDisconnect(true)}
                                             type="button">
                                                Manage connection
                                                <ChevronRight size={16} />
                                            </Button>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="channel-disconnected-state">
                                            <div className="channel-disconnected-icon">
                                                <Unplug size={21} />
                                            </div>
                                            <div>
                                                <strong>WhatsApp is not connected</strong>
                                                <p>
                                                    Connect your WhatsApp Business account to
                                                    start managing customer conversations in
                                                    leedie.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="channel-card-footer">
                                            <div className="channel-footer-note">
                                                <Clock3 size={15} />
                                                <span>{lastChannelAction}</span>
                                            </div>

                                            <Button
                                                variant="primary"
                                                size="small"
                                                onClick={reconnectWhatsApp}
                                             type="button">
                                                <RefreshCw size={15} />
                                                Reconnect
                                            </Button>
                                        </div>
                                    </>
                                )}
                            </section>

                            <section className="channels-coming-section">
                                <div className="channels-section-heading">
                                    <div>
                                        <h3>More ways to connect</h3>
                                        <p>Additional channels we&apos;re working on.</p>
                                    </div>
                                </div>

                                <div className="channels-upcoming-grid">
                                    <div className="channel-upcoming-card">
                                        <div className="channel-upcoming-icon instagram">
                                            <span>◎</span>
                                        </div>
                                        <div className="channel-upcoming-copy">
                                            <strong>Instagram</strong>
                                            <span>Coming soon</span>
                                        </div>
                                        <span className="channel-coming-label">Soon</span>
                                    </div>

                                    <div className="channel-upcoming-card">
                                        <div className="channel-upcoming-icon messenger">
                                            <MessageCircle size={22} />
                                        </div>
                                        <div className="channel-upcoming-copy">
                                            <strong>Facebook Messenger</strong>
                                            <span>Coming soon</span>
                                        </div>
                                        <span className="channel-coming-label">Soon</span>
                                    </div>
                                </div>
                            </section>

                            <div className="channels-info">
                                <div className="channels-info-icon">
                                    <ShieldCheck size={18} />
                                </div>
                                <div>
                                    <strong>Your channels, your control</strong>
                                    <p>
                                        Channel connections belong to your workspace. You can
                                        manage or disconnect them at any time.
                                    </p>
                                </div>
                                <ArrowUpRight size={17} />
                            </div>
                        </section>
                    )}

                    {activeTab === "Notifications" && (
                        <section>
                            <div className="settings-section-heading">
                                <div>
                                    <h2>Notification preferences</h2>
                                    <p>
                                        Choose which updates you want to receive about your business.
                                    </p>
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
                                    <div
                                        className="settings-notification-row"
                                        key={key}
                                    >
                                        <div>
                                            <strong>{title}</strong>
                                            <p>{description}</p>
                                        </div>
                                        <button
                                            type="button"
                                            role="switch"
                                            aria-label={title}
                                            aria-checked={notifications[key]}
                                            className={`settings-switch ${notifications[key] ? "on" : ""}`}
                                            onClick={() => toggleNotification(key)}
                                        >
                                            <span />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="settings-info-panel">
                                <Bell size={19} />
                                <div>
                                    <strong>Notification delivery</strong>
                                    <p>
                                        Choose how and where your workspace receives notifications.
                                    </p>
                                </div>
                            </div>
                        </section>
                    )}

                    {activeTab === "Billing" && (
                        <section className="settings-billing">
                            <div className="settings-section-heading">
                                <div>
                                    <h2>Plan and billing</h2>
                                    <p>
                                        Manage your leedie plan, usage and billing details.
                                    </p>
                                </div>
                            </div>

                            <div className="settings-billing-hero">
                                <div>
                                    <span className="settings-billing-label">CURRENT PLAN</span>
                                    <h2>{plan}</h2>
                                    <p>
                                        {subscriptionActive
                                            ? `R${currentPlan.price.toLocaleString("en-ZA")} / month · billed monthly`
                                            : "Your subscription is cancelled."}
                                    </p>
                                </div>
                                <StatusBadge
                                    label={subscriptionActive ? "Active" : "Cancelled"}
                                    tone={subscriptionActive ? "active" : "pending"}
                                />
                            </div>

                            <div className="settings-billing-summary settings-card">
                                <div className="settings-billing-summary-item">
                                    <span>Billing cycle</span>
                                    <strong>Monthly</strong>
                                </div>
                                <div className="settings-billing-summary-item">
                                    <span>Next renewal</span>
                                    <strong>
                                        {subscriptionActive
                                            ? "22 December 2026"
                                            : "Not scheduled"}
                                    </strong>
                                </div>
                                <div className="settings-billing-summary-item">
                                    <span>Payment method</span>
                                    <strong>Not added</strong>
                                </div>
                            </div>

                            <div className="settings-section-heading settings-heading-spaced">
                                <div>
                                    <h2>Usage this month</h2>
                                    <p>
                                        Usage against your current plan limits.
                                    </p>
                                </div>
                            </div>

                            <div className="settings-usage-grid">
                                {[
                                    {
                                        label: "Conversations",
                                        used: 342,
                                        limit: currentPlan.conversations,
                                    },
                                    {
                                        label: "Orders",
                                        used: 68,
                                        limit: currentPlan.orders,
                                    },
                                    {
                                        label: "Team members",
                                        used: 2,
                                        limit: currentPlan.seats,
                                    },
                                ].map((item) => {
                                    const percentage = Math.min(
                                        100,
                                        Math.round((item.used / item.limit) * 100)
                                    );

                                    return (
                                        <div
                                            className="settings-usage-card settings-card"
                                            key={item.label}
                                        >
                                            <div className="settings-usage-heading">
                                                <strong>{item.label}</strong>
                                                <span>
                                                    {item.used.toLocaleString("en-ZA")} /{" "}
                                                    {item.limit.toLocaleString("en-ZA")}
                                                </span>
                                            </div>
                                            <div
                                                className="settings-usage-track"
                                                role="progressbar"
                                                aria-label={`${item.label} usage`}
                                                aria-valuemin={0}
                                                aria-valuemax={item.limit}
                                                aria-valuenow={item.used}
                                            >
                                                <span style={{ width: `${percentage}%` }} />
                                            </div>
                                            <p>{percentage}% of plan limit used</p>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="settings-section-heading settings-heading-spaced">
                                <div>
                                    <h2>Choose a plan</h2>
                                    <p>Plans are priced in South African rand, billed monthly.</p>
                                </div>
                            </div>

                            <div className="settings-billing-plans">
                                {billingPlans.map((item) => {
                                    const isCurrent = item.name === plan;

                                    return (
                                        <article
                                            className={`settings-billing-plan ${isCurrent ? "current" : ""}`}
                                            key={item.name}
                                        >
                                            <div className="settings-billing-plan-top">
                                                <div>
                                                    <h3>{item.name}</h3>
                                                    <p>{item.description}</p>
                                                </div>
                                                {isCurrent && (
                                                    <StatusBadge label="Current plan" tone="active" />
                                                )}
                                            </div>

                                            <div className="settings-billing-price">
                                                <strong>
                                                    R{item.price.toLocaleString("en-ZA")}
                                                </strong>
                                                <span>/ month</span>
                                            </div>

                                            <ul>
                                                <li>
                                                    <Check size={15} />{" "}
                                                    {item.conversations.toLocaleString("en-ZA")} conversations / month
                                                </li>
                                                <li>
                                                    <Check size={15} />{" "}
                                                    {item.orders.toLocaleString("en-ZA")} orders / month
                                                </li>
                                                <li>
                                                    <Check size={15} /> {item.seats} team members
                                                </li>
                                            </ul>

                                            <Button
                                                type="button"
                                                variant={isCurrent ? "secondary" : "primary"}
                                                disabled={isCurrent && subscriptionActive}
                                                onClick={() => {
                                                    setPlan(item.name);
                                                    setSubscriptionActive(true);
                                                }}
                                            >
                                                {isCurrent
                                                    ? subscriptionActive
                                                        ? "Current plan"
                                                        : "Reactivate plan"
                                                    : "Choose plan"}
                                            </Button>
                                        </article>
                                    );
                                })}
                            </div>

                            <div className="settings-section-heading settings-heading-spaced">
                                <div>
                                    <h2>Billing history</h2>
                                    <p>Recent invoices for your workspace.</p>
                                </div>
                            </div>

                            <div className="settings-card settings-invoice-list">
                                {[
                                    {
                                        date: "01 November 2026",
                                        reference: "LD-2026-011",
                                        amount: "R199.00",
                                    },
                                    {
                                        date: "01 October 2026",
                                        reference: "LD-2026-010",
                                        amount: "R199.00",
                                    },
                                    {
                                        date: "01 September 2026",
                                        reference: "LD-2026-009",
                                        amount: "R199.00",
                                    },
                                ].map((invoice) => (
                                    <div
                                        className="settings-invoice-row"
                                        key={invoice.reference}
                                    >
                                        <div>
                                            <strong>{invoice.date}</strong>
                                            <span>{invoice.reference}</span>
                                        </div>
                                        <strong>{invoice.amount}</strong>
                                        <StatusBadge label="Paid" tone="active" />
                                    </div>
                                ))}
                            </div>

                            <div className="settings-billing-actions">
                                {subscriptionActive ? (
                                    <Button
                                        type="button"
                                        variant="danger"
                                        onClick={() => setShowCancel(true)}
                                    >
                                        <X size={15} />
                                        Cancel subscription
                                    </Button>
                                ) : (
                                    <Button
                                        type="button"
                                        variant="primary"
                                        onClick={() => setSubscriptionActive(true)}
                                    >
                                        Reactivate subscription
                                    </Button>
                                )}
                            </div>
                        </section>
                    )}
                </main>
            </div>

            <SideDrawer
                open={showInvite}
                onClose={() => setShowInvite(false)}
                eyebrow="WORKSPACE"
                title="Invite a team member"
                width="460px"
                className="settings-invite-drawer"
                footer={
                    <div className="settings-drawer-footer">
                        <Button
                            variant="secondary"
                            onClick={() => setShowInvite(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            disabled={!inviteName.trim() || !inviteEmail.trim()}
                            onClick={inviteMember}
                        >
                            Send invitation
                        </Button>
                    </div>
                }
            >
                <div className="settings-invite-drawer-body">
                    <FormField className="settings-field" label="Full name">
                        <input
                            value={inviteName}
                            onChange={(event) => setInviteName(event.target.value)}
                            placeholder="e.g. Thandi Mokoena"
                        />
                    </FormField>

                    <FormField className="settings-field" label="Email address">
                        <input
                            type="email"
                            value={inviteEmail}
                            onChange={(event) => setInviteEmail(event.target.value)}
                            placeholder="name@example.com"
                        />
                    </FormField>

                    <FormField className="settings-field" label="Role">
                        <SelectField
                            value={inviteRole}
                            onChange={(event) =>
                                setInviteRole(event.target.value as "Admin" | "Agent")
                            }
                        >
                            <option value="Agent">Agent</option>
                            <option value="Admin">Admin</option>
                        </SelectField>
                    </FormField>

                    <div className="settings-info-panel">
                        <Users size={18} />
                        <div>
                            <strong>{inviteRole} access</strong>
                            <p>{roleDescriptions[inviteRole]}</p>
                        </div>
                    </div>
                </div>
            </SideDrawer>

            {showCancel && (
                <div
                    className="settings-overlay"
                    onMouseDown={() => setShowCancel(false)}
                >
                    <div
                        className="settings-confirm-dialog"
                        onMouseDown={(event) => event.stopPropagation()}
                    >
                        <div className="settings-confirm-icon warning">
                            <X size={22} />
                        </div>
                        <h3>Cancel subscription?</h3>
                        <p>
                            Your subscription will be cancelled and your plan access will remain available until the end of the billing period.
                        </p>
                        <div className="settings-confirm-actions">
                            <Button
                                variant="secondary"
                                onClick={() => setShowCancel(false)}
                             type="button">
                                Keep subscription
                            </Button>
                            <Button
                                variant="danger"
                                onClick={() => {
                                    setSubscriptionActive(false);
                                    setShowCancel(false);
                                }}
                             type="button">
                                Cancel subscription
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {showDisconnect && (
                <div
                    className="channels-modal-backdrop"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setShowDisconnect(false);
                        }
                    }}
                >
                    <div
                        className="channels-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="disconnect-title"
                    >
                        <IconButton
                            className="channels-modal-close"
                            onClick={() => setShowDisconnect(false)}
                            aria-label="Close dialog"
                         type="button">
                            <X size={19} />
                        </IconButton>

                        <div className="channels-modal-icon warning">
                            <Unplug size={22} />
                        </div>

                        <h3 id="disconnect-title">Disconnect WhatsApp?</h3>
                        <p>
                            This will remove WhatsApp from your connected channels.
                            You can reconnect it later.
                        </p>

                        <div className="channels-modal-actions">
                            <Button
                                variant="secondary" size="small"
                                onClick={() => setShowDisconnect(false)}
                             type="button">
                                Keep connected
                            </Button>
                            <Button
                                variant="primary"
                                size="small"
                                onClick={disconnectWhatsApp}
                             type="button">
                                Disconnect
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {showConnect && (
                <div
                    className="channels-modal-backdrop"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setShowConnect(false);
                        }
                    }}
                >
                    <div
                        className="channels-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="connect-title"
                    >
                        <IconButton
                            className="channels-modal-close"
                            onClick={() => setShowConnect(false)}
                            aria-label="Close dialog"
                         type="button">
                            <X size={19} />
                        </IconButton>

                        <div className="channel-whatsapp-icon modal-whatsapp">
                            <MessageCircle size={25} />
                        </div>

                        <h3 id="connect-title">Connect WhatsApp Business</h3>
                        <p>
                            Link your business messaging channel to manage customer
                            conversations from your leedie inbox.
                        </p>

                        <div className="channels-modal-actions">
                            <Button
                                variant="secondary" size="small"
                                onClick={() => setShowConnect(false)}
                             type="button">
                                Cancel
                            </Button>
                            <Button
                                variant="primary" size="small"
                                onClick={connectWhatsApp}
                             type="button">
                                Continue
                                <ExternalLink size={15} />
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}