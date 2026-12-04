"use client";

import { useCallback, useEffect, useRef, useMemo, useState, type FormEvent } from "react";
import {
    LayoutDashboard,
    MessageCircle,
    ShoppingBag,
    ClipboardList,
    Users,
    Package,
    ChartNoAxesCombined,
    Settings,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Menu,
    X,
    Bell,
    Search,
    Plus,
    LogOut,
    HelpCircle,
    UserRound,
    CreditCard,
    Check,
    CircleHelp,
    ArrowUpRight,
    CheckCheck,
    LifeBuoy,
} from "lucide-react";

import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import Dashboard from "../dashboard/dashboard";
import Inbox from "../inbox/inbox";
import Sales from "../sales/sales";
import Orders from "../orders/orders";
import Customers from "../customers/customers";
import Products from "../products/products";
import Analytics from "../analytics/analytics";
import Setting from "../settings/settings";
import HelpSupport from "../support/help-support";
import Payments from "../payments/payments";
import Footer from "./footer";

import "../dashboard/dashboard.css";
import "../sales/sales.css";
import "../orders/orders.css";
import "../customers/customers.css";
import "../products/products.css";
import "../analytics/analytics.css";
import "../settings/settings.css";
import "../support/help-support.css";
import "../payments/payments.css";
import "./app-shell.css";

const navigation = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Inbox", icon: MessageCircle, count: "8" },
    { label: "Sales", icon: ShoppingBag },
    { label: "Payments", icon: CreditCard },
    { label: "Orders", icon: ClipboardList },
    { label: "Customers", icon: Users },
    { label: "Products", icon: Package },
    { label: "Analytics", icon: ChartNoAxesCombined },
];

const searchablePages = [
    { label: "Dashboard", description: "Your business overview" },
    { label: "Inbox", description: "Customer conversations and messages" },
    { label: "Sales", description: "Requests and payment collection" },
    { label: "Payments", description: "Payment submissions and review" },
    { label: "Orders", description: "Confirmed orders and fulfilment" },
    { label: "Customers", description: "Your customer directory" },
    { label: "Products", description: "Products and catalogue" },
    { label: "Analytics", description: "Revenue and business performance" },
    { label: "Settings", description: "Workspace and account settings" },
    { label: "Profile", description: "Your profile and account details" },
    { label: "Help & support", description: "Guides and support" },
];

type SettingsTab = "General" | "Profile" | "Team" | "Channels" | "Notifications" | "Billing";
type Workspace = { id: string; name: string };
const DEFAULT_WORKSPACES: Workspace[] = [{ id: "glowa-vee", name: "Glowa Vee" }];

const initialNotifications = [
    {
        id: 1,
        title: "New customer message",
        description: "Thandi Mokoena sent you a WhatsApp message.",
        time: "5 minutes ago",
        page: "Inbox",
        unread: true,
    },
    {
        id: 2,
        title: "Payment needs review",
        description: "A payment confirmation is waiting for your review.",
        time: "25 minutes ago",
        page: "Payments",
        unread: true,
    },
    {
        id: 3,
        title: "New customer added",
        description: "A new customer was added to your workspace.",
        time: "Yesterday",
        page: "Customers",
        unread: false,
    },
];

export default function AppShell() {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activePage, setActivePage] = useState("Dashboard");
    const [pageHistory, setPageHistory] = useState<string[]>([]);
    const [settingsTab, setSettingsTab] = useState<SettingsTab>("General");
    const [userName, setUserName] = useState("Daniel Mathebula");
    const userInitials = userName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("") || "U";
    const [workspaceOpen, setWorkspaceOpen] = useState(false);
    const [workspaces, setWorkspaces] = useState<Workspace[]>(DEFAULT_WORKSPACES);
    const [activeWorkspaceId, setActiveWorkspaceId] = useState("glowa-vee");
    const [workspacesReady, setWorkspacesReady] = useState(false);
    const [workspaceModalOpen, setWorkspaceModalOpen] = useState(false);
    const [workspaceName, setWorkspaceName] = useState("");
    const [workspaceError, setWorkspaceError] = useState("");
    const [profileOpen, setProfileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState(initialNotifications);

    const router = useRouter();
    const activeWorkspace = workspaces.find((workspace) => workspace.id === activeWorkspaceId) ?? workspaces[0] ?? DEFAULT_WORKSPACES[0];
    const workspaceInitial = activeWorkspace.name.trim().charAt(0).toUpperCase() || "W";

    useEffect(() => {
        try {
            const savedWorkspaces = window.localStorage.getItem("leedie_workspaces");
            const savedActiveWorkspace = window.localStorage.getItem("leedie_active_workspace");
            const parsed = savedWorkspaces ? JSON.parse(savedWorkspaces) : null;
            const validWorkspaces = Array.isArray(parsed)
                ? parsed.filter((item): item is Workspace =>
                    item && typeof item.id === "string" && typeof item.name === "string" && item.name.trim().length > 0
                )
                : [];
            const nextWorkspaces = validWorkspaces.length > 0 ? validWorkspaces : DEFAULT_WORKSPACES;
            setWorkspaces(nextWorkspaces);
            setActiveWorkspaceId(
                nextWorkspaces.some((workspace) => workspace.id === savedActiveWorkspace)
                    ? savedActiveWorkspace as string
                    : nextWorkspaces[0].id
            );
        } catch {
            setWorkspaces(DEFAULT_WORKSPACES);
            setActiveWorkspaceId(DEFAULT_WORKSPACES[0].id);
        } finally {
            setWorkspacesReady(true);
        }
    }, []);

    useEffect(() => {
        if (!workspacesReady) return;
        window.localStorage.setItem("leedie_workspaces", JSON.stringify(workspaces));
        window.localStorage.setItem("leedie_active_workspace", activeWorkspaceId);
    }, [workspaces, activeWorkspaceId, workspacesReady]);

    const switchWorkspace = (workspaceId: string) => {
        if (!workspaces.some((workspace) => workspace.id === workspaceId)) return;
        setActiveWorkspaceId(workspaceId);
        setWorkspaceOpen(false);
        setPageHistory([]);
        setActivePage("Dashboard");
        setMobileOpen(false);
    };

    const createWorkspace = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const name = workspaceName.trim();

        if (name.length < 2) {
            setWorkspaceError("Enter a workspace name with at least 2 characters.");
            return;
        }

        if (workspaces.some((workspace) => workspace.name.toLowerCase() === name.toLowerCase())) {
            setWorkspaceError("A workspace with this name already exists.");
            return;
        }

        const workspace = { id: `workspace-${Date.now()}`, name };
        setWorkspaces((current) => [...current, workspace]);
        setActiveWorkspaceId(workspace.id);
        setWorkspaceName("");
        setWorkspaceError("");
        setWorkspaceModalOpen(false);
        setWorkspaceOpen(false);
        setPageHistory([]);
        setActivePage("Dashboard");
        setMobileOpen(false);
    };

    const unreadNotifications = notifications.filter(
        (notification) => notification.unread
    ).length;

    const searchResults = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        if (!query) {
            return searchablePages.slice(0, 5);
        }

        return searchablePages.filter((page) =>
            `${page.label} ${page.description}`.toLowerCase().includes(query)
        );
    }, [searchTerm]);

    const selectPage = (page: string) => {
        setMobileOpen(false);
        setSearchOpen(false);
        setNotificationsOpen(false);
        setProfileOpen(false);
        setWorkspaceOpen(false);

        if (page === "Help & support") {
            window.dispatchEvent(new Event("leedie:open-support-chat"));
            return;
        }

        if (page === "Profile") {
            setSettingsTab("Profile");
        }

        if (page !== activePage) {
            setPageHistory((current) => [...current, activePage]);
            setActivePage(page);
        }
    };

    const goBack = () => {
        setMobileOpen(false);
        setSearchOpen(false);
        setNotificationsOpen(false);
        setProfileOpen(false);
        setWorkspaceOpen(false);

        const drawerCloseEvent = new Event(
            "leedie:close-active-drawer",
            { cancelable: true },
        );

        window.dispatchEvent(drawerCloseEvent);

        if (drawerCloseEvent.defaultPrevented) {
            return;
        }

        if (pageHistory.length > 0) {
            const previousPage = pageHistory[pageHistory.length - 1];

            setPageHistory((current) => current.slice(0, -1));
            setActivePage(previousPage);
            return;
        }

        if (activePage !== "Dashboard") {
            setActivePage("Dashboard");
        }
    };

    const canGoBack =
        pageHistory.length > 0 || activePage !== "Dashboard";

    const signOut = () => {
        window.localStorage.removeItem("leedie_demo_session");
        window.localStorage.removeItem("leedie_active_workspace");
        router.push("/login");
    };

    const markAllNotificationsRead = () => {
        setNotifications((current) =>
            current.map((notification) => ({
                ...notification,
                unread: false,
            }))
        );
    };

    const openNotification = (id: number, page: string) => {
        setNotifications((current) =>
            current.map((notification) =>
                notification.id === id
                    ? { ...notification, unread: false }
                    : notification
            )
        );

        selectPage(page);
    };

    useEffect(() => {
        const handleNavigatePage = (event: Event) => {
            const page = (event as CustomEvent<string>).detail;

            if (typeof page === "string" && page.trim()) {
                selectPage(page);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (
                (event.metaKey || event.ctrlKey) &&
                event.key.toLowerCase() === "k"
            ) {
                event.preventDefault();
                setSearchOpen((current) => !current);
                setNotificationsOpen(false);
                setProfileOpen(false);
            }

            if (event.key === "Escape") {
                setSearchOpen(false);
                setNotificationsOpen(false);
                setProfileOpen(false);
                setWorkspaceOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("leedie:navigate-page", handleNavigatePage);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("leedie:navigate-page", handleNavigatePage);
        };
    }, [selectPage]);

    type FlyoutPosition = {
        top: number;
        right: number;
    };

    const workspaceDropdownRef = useRef<HTMLDivElement | null>(null);

    const notificationButtonRef = useRef<HTMLButtonElement | null>(null);
    const profileButtonRef = useRef<HTMLButtonElement | null>(null);

    const notificationDropdownRef = useRef<HTMLDivElement | null>(null);
    const profileDropdownRef = useRef<HTMLDivElement | null>(null);

    const [notificationFlyoutPosition, setNotificationFlyoutPosition] =
        useState<FlyoutPosition | null>(null);

    const [profileFlyoutPosition, setProfileFlyoutPosition] =
        useState<FlyoutPosition | null>(null);

    const getFlyoutPosition = useCallback(
        (button: HTMLButtonElement | null): FlyoutPosition | null => {
            if (!button || typeof window === "undefined") {
                return null;
            }

            const rect = button.getBoundingClientRect();

            return {
                top: rect.bottom + 8,
                right: Math.max(12, window.innerWidth - rect.right),
            };
        },
        []
    );

    const toggleNotifications = () => {
        const nextOpen = !notificationsOpen;

        if (nextOpen) {
            setNotificationFlyoutPosition(
                getFlyoutPosition(notificationButtonRef.current)
            );
        }

        setNotificationsOpen(nextOpen);
        setProfileOpen(false);
    };

    const toggleProfile = () => {
        const nextOpen = !profileOpen;

        if (nextOpen) {
            setProfileFlyoutPosition(
                getFlyoutPosition(profileButtonRef.current)
            );
        }

        setProfileOpen(nextOpen);
        setNotificationsOpen(false);
    };

    /* Close flyouts when clicking outside or pressing Escape. */
    useEffect(() => {
        if (!notificationsOpen && !profileOpen) {
            return;
        }

        const handlePointerDown = (event: PointerEvent) => {
            const target = event.target;

            if (!(target instanceof Node)) {
                return;
            }

            const insideFlyout =
                notificationButtonRef.current?.contains(target) ||
                notificationDropdownRef.current?.contains(target) ||
                profileButtonRef.current?.contains(target) ||
                profileDropdownRef.current?.contains(target);

            if (!insideFlyout) {
                setNotificationsOpen(false);
                setProfileOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setNotificationsOpen(false);
                setProfileOpen(false);
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [notificationsOpen, profileOpen]);

    /* Keep the flyouts aligned with their trigger buttons. */
    useEffect(() => {
        if (!notificationsOpen && !profileOpen) {
            return;
        }

        const updatePositions = () => {
            if (notificationsOpen) {
                setNotificationFlyoutPosition(
                    getFlyoutPosition(notificationButtonRef.current)
                );
            }

            if (profileOpen) {
                setProfileFlyoutPosition(
                    getFlyoutPosition(profileButtonRef.current)
                );
            }
        };

        window.addEventListener("resize", updatePositions);
        window.addEventListener("scroll", updatePositions, true);

        return () => {
            window.removeEventListener("resize", updatePositions);
            window.removeEventListener("scroll", updatePositions, true);
        };
    }, [notificationsOpen, profileOpen, getFlyoutPosition]);

    /* Close workspace dropdown when clicking outside it. */
    useEffect(() => {
        if (!workspaceOpen) {
            return;
        }

        const handlePointerDown = (event: PointerEvent) => {
            const target = event.target;

            if (!(target instanceof Node)) {
                return;
            }

            if (!workspaceDropdownRef.current?.contains(target)) {
                setWorkspaceOpen(false);
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
        };
    }, [workspaceOpen]);

    return (
        <div className="app-container">
            {mobileOpen && (
                <button
                    className="mobile-backdrop"
                    aria-label="Close navigation"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside
                className={`sidebar ${
                    collapsed ? "sidebar-collapsed" : ""
                } ${mobileOpen ? "sidebar-mobile-open" : ""}`}
            >
                <div className="sidebar-brand">
                    <div className="brand-symbol">+</div>

                    {!collapsed && (
                        <span className="brand-wordmark">leedie</span>
                    )}

                    <button
                        className="sidebar-close mobile-only"
                        onClick={() => setMobileOpen(false)}
                        aria-label="Close sidebar"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="workspace-wrapper" ref={workspaceDropdownRef}>
                    <button
                        className="workspace-selector"
                        onClick={() => setWorkspaceOpen(!workspaceOpen)}
                    >
                        <div className="workspace-avatar">{workspaceInitial}</div>

                        {!collapsed && (
                            <>
                                <div className="workspace-info">
                                    <span className="workspace-label">
                                        WORKSPACE
                                    </span>
                                    <strong>{activeWorkspace.name}</strong>
                                </div>
                                <ChevronDown size={16} />
                            </>
                        )}
                    </button>

                    {workspaceOpen && (
                        <div className="workspace-dropdown">
                            <div className="dropdown-heading">
                                Your workspace
                            </div>

                            {workspaces.map((workspace) => (
                                <button
                                    key={workspace.id}
                                    type="button"
                                    className="workspace-option"
                                    aria-current={workspace.id === activeWorkspaceId ? "true" : undefined}
                                    onClick={() => switchWorkspace(workspace.id)}
                                >
                                    <span className="workspace-avatar">{workspace.name.trim().charAt(0).toUpperCase()}</span>
                                    <span>{workspace.name}</span>
                                    {workspace.id === activeWorkspaceId && (
                                        <span className="selected-workspace-dot" aria-hidden="true" />
                                    )}
                                </button>
                            ))}

                            <button
                                type="button"
                                className="add-workspace"
                                onClick={() => {
                                    setWorkspaceName("");
                                    setWorkspaceError("");
                                    setWorkspaceOpen(false);
                                    setWorkspaceModalOpen(true);
                                }}
                            >
                                <Plus size={16} />
                                Add workspace
                            </button>
                        </div>
                    )}
                </div>

                <div className="sidebar-section-label">
                    {!collapsed && "WORKSPACE"}
                </div>

                <nav className="sidebar-navigation">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const active = activePage === item.label;

                        return (
                            <button
                                key={item.label}
                                className={`nav-item ${
                                    active ? "nav-item-active" : ""
                                }`}
                                onClick={() => selectPage(item.label)}
                                title={collapsed ? item.label : undefined}
                            >
                                <Icon size={19} strokeWidth={1.8} />

                                {!collapsed && <span>{item.label}</span>}

                                {!collapsed && item.count && (
                                    <span className="nav-count">
                                        {item.count}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </nav>

                <div className="sidebar-bottom">
                    <div className="sidebar-section-label">
                        {!collapsed && "PREFERENCES"}
                    </div>

                    <button
                        className={`nav-item ${
                            activePage === "Settings"
                                ? "nav-item-active"
                                : ""
                        }`}
                        onClick={() => selectPage("Settings")}
                        title={collapsed ? "Settings" : undefined}
                    >
                        <Settings size={19} strokeWidth={1.8} />
                        {!collapsed && <span>Settings</span>}
                    </button>

                    <button
                        className={`nav-item ${
                            activePage === "Help & support"
                                ? "nav-item-active"
                                : ""
                        }`}
                        onClick={() => selectPage("Help & support")}
                        title={collapsed ? "Help & support" : undefined}
                    >
                        <HelpCircle size={19} strokeWidth={1.8} />
                        {!collapsed && <span>Help & support</span>}
                    </button>

                    {!collapsed && (
                        <div className="sidebar-upgrade">
                            <div className="upgrade-icon">
                                <ArrowUpRight size={18} />
                            </div>
                            <strong>Make more happen.</strong>
                            <p>Unlock more ways to grow your business.</p>
                            <button
                                onClick={() => {
                                    setSettingsTab("Channels");
                                    selectPage("Settings");
                                }}
                            >
                                Explore channels
                                <ChevronRight size={15} />
                            </button>
                        </div>
                    )}

                    <div className="sidebar-footer">
                        <div className="user-avatar">{userInitials}</div>

                        {!collapsed && (
                            <div className="user-details">
                                <strong>{userName}</strong>
                                <span>Workspace owner</span>
                            </div>
                        )}
                    </div>
                </div>

                <button
                    className="collapse-button desktop-only"
                    onClick={() => setCollapsed(!collapsed)}
                    aria-label={
                        collapsed ? "Expand sidebar" : "Collapse sidebar"
                    }
                >
                    {collapsed ? (
                        <ChevronRight size={18} />
                    ) : (
                        <ChevronLeft
                            className="collapse-chevron-left"
                            size={18}
                        />
                    )}
                </button>
            </aside>

            <main className="main-area">
                <header className="topbar">
                    <div className="topbar-left">
                        <button
                            className="icon-button mobile-only"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Open navigation"
                        >
                            <Menu size={22} />
                        </button>

                        {canGoBack && (
                            <button
                                className="icon-button"
                                onClick={goBack}
                                aria-label="Go back"
                                title="Go back"
                            >
                                <ChevronLeft size={19} />
                            </button>
                        )}

                        <div className="breadcrumb">
                            <span>Workspace</span>
                            <span className="breadcrumb-divider">/</span>
                            <strong>{activePage}</strong>
                        </div>
                    </div>

                    <div className="topbar-actions">
                        <button
                            className="search-trigger"
                            onClick={() => {
                                setSearchOpen(true);
                                setNotificationsOpen(false);
                                setProfileOpen(false);
                            }}
                        >
                            <Search size={17} />
                            <span>Search anything</span>
                            <kbd>⌘ K</kbd>
                        </button>

                        {/* Notifications */}
                        <div className="topbar-menu-wrapper">
                            <button
                                ref={notificationButtonRef}
                                className="icon-button notification-button"
                                aria-label="Notifications"
                                aria-expanded={notificationsOpen}
                                aria-controls="leedie-notification-flyout"
                                onClick={toggleNotifications}
                            >
                                <Bell size={19} />
                                {unreadNotifications > 0 && (
                                    <span className="notification-dot" />
                                )}
                            </button>
                        </div>

                        <div className="topbar-divider" />

                        {/* Profile */}
                        <div className="topbar-menu-wrapper profile-menu-wrapper">
                            <button
                                ref={profileButtonRef}
                                className="topbar-profile"
                                aria-label="Open profile menu"
                                aria-expanded={profileOpen}
                                aria-controls="leedie-profile-flyout"
                                onClick={toggleProfile}
                            >
                                <div className="user-avatar user-avatar-small">
                                    {userInitials}
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Notification flyout rendered outside the app shell. */}
                    {notificationsOpen &&
                        notificationFlyoutPosition &&
                        typeof document !== "undefined" &&
                        createPortal(
                            <div
                                ref={notificationDropdownRef}
                                id="leedie-notification-flyout"
                                className="topbar-dropdown notification-dropdown"
                                style={{
                                    position: "fixed",
                                    top: notificationFlyoutPosition.top,
                                    right: notificationFlyoutPosition.right,
                                    zIndex: "var(--z-navbar-flyouts)",
                                }}
                            >
                                <div className="dropdown-title-row">
                                    <div>
                                        <strong>Notifications</strong>
                                        <span>{unreadNotifications} unread</span>
                                    </div>

                                    <button
                                        className="dropdown-text-action"
                                        onClick={markAllNotificationsRead}
                                    >
                                        <CheckCheck size={14} />
                                        Mark all read
                                    </button>
                                </div>

                                <div className="notification-list">
                                    {notifications.map((notification) => (
                                        <button
                                            key={notification.id}
                                            className={`notification-item ${
                                                notification.unread
                                                    ? "notification-unread"
                                                    : ""
                                            }`}
                                            onClick={() => {
                                                setNotificationsOpen(false);
                                                openNotification(
                                                    notification.id,
                                                    notification.page
                                                );
                                            }}
                                        >
                                            <span className="notification-icon">
                                                <Bell size={15} />
                                            </span>

                                            <span className="notification-copy">
                                                <strong>{notification.title}</strong>
                                                <span>{notification.description}</span>
                                                <small>{notification.time}</small>
                                            </span>

                                            {notification.unread && (
                                                <span className="unread-indicator" />
                                            )}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    className="dropdown-footer-action"
                                    onClick={markAllNotificationsRead}
                                >
                                    <Check size={14} />
                                    Mark notifications as read
                                </button>
                            </div>,
                            document.body
                        )}

                    {/* Profile flyout rendered outside the app shell. */}
                    {profileOpen &&
                        profileFlyoutPosition &&
                        typeof document !== "undefined" &&
                        createPortal(
                            <div
                                ref={profileDropdownRef}
                                id="leedie-profile-flyout"
                                className="topbar-dropdown profile-flyout"
                                style={{
                                    position: "fixed",
                                    top: profileFlyoutPosition.top,
                                    right: profileFlyoutPosition.right,
                                    zIndex: "var(--z-navbar-flyouts)",
                                }}
                            >
                                <div className="profile-flyout-heading">
                                    <div className="user-avatar">
                                        {userInitials}
                                    </div>

                                    <div>
                                        <strong>{userName}</strong>
                                        <span>Workspace owner</span>
                                    </div>
                                </div>

                                <div className="dropdown-separator" />

                                <button
                                    onClick={() => {
                                        setProfileOpen(false);
                                        selectPage("Profile");
                                    }}
                                >
                                    <UserRound size={16} />
                                    My profile
                                </button>

                                <button
                                    onClick={() => {
                                        setProfileOpen(false);
                                        selectPage("Settings");
                                    }}
                                >
                                    <Settings size={16} />
                                    Account settings
                                </button>

                                <button
                                    onClick={() => {
                                        setProfileOpen(false);
                                        selectPage("Help & support");
                                    }}
                                >
                                    <LifeBuoy size={16} />
                                    Help & support
                                </button>

                                <button
                                    onClick={() => {
                                        setProfileOpen(false);
                                        selectPage("Settings");
                                    }}
                                >
                                    <CreditCard size={16} />
                                    Billing
                                </button>

                                <div className="dropdown-separator" />

                                <button
                                    className="profile-signout"
                                    onClick={() => {
                                        setProfileOpen(false);
                                        signOut();
                                    }}
                                >
                                    <LogOut size={16} />
                                    Sign out
                                </button>
                            </div>,
                            document.body
                        )}
                </header>

                <div className="page-content">
                    {activePage === "Dashboard" ? (
                        <Dashboard onNavigate={selectPage} />
                    ) : activePage === "Inbox" ? (
                        <Inbox />
                    ) : activePage === "Sales" ? (
                        <Sales />
                    ) : activePage === "Payments" ? (
                        <Payments />
                    ) : activePage === "Orders" ? (
                        <Orders />
                    ) : activePage === "Customers" ? (
                        <Customers />
                    ) : activePage === "Products" ? (
                        <Products />
                    ) : activePage === "Analytics" ? (
                        <Analytics />
                    ) : activePage === "Settings" ||
                      activePage === "Profile" ? (
                        <Setting
                            initialTab={settingsTab}
                            onTabChange={setSettingsTab}
                            onProfileNameChange={setUserName}
                        />
                    ) : activePage === "Help & support" ? (
                        <HelpSupport />
                    ) : (
                        <div className="coming-soon">
                            <div className="coming-soon-icon">
                                <CircleHelp size={25} />
                            </div>
                            <h2>{activePage}</h2>
                            <p>
                                We&apos;re getting this part of leedie ready
                                for you.
                            </p>
                            <button onClick={() => selectPage("Dashboard")}>
                                Back to dashboard
                            </button>
                        </div>
                    )}
                </div>
                <Footer />
            </main>

            {workspaceModalOpen && (
                <div
                    className="workspace-modal-overlay"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setWorkspaceModalOpen(false);
                    }}
                >
                    <form
                        className="workspace-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="workspace-modal-title"
                        onSubmit={createWorkspace}
                    >
                        <div className="workspace-modal-heading">
                            <div>
                                <span>WORKSPACE SETUP</span>
                                <h2 id="workspace-modal-title">Create a workspace</h2>
                                <p>Give this workspace a name so you can keep its work organised.</p>
                            </div>
                            <button type="button" onClick={() => setWorkspaceModalOpen(false)} aria-label="Close dialog">
                                <X size={18} />
                            </button>
                        </div>
                        <label className="workspace-modal-field">
                            <span>Workspace name</span>
                            <input
                                autoFocus
                                value={workspaceName}
                                onChange={(event) => {
                                    setWorkspaceName(event.target.value);
                                    setWorkspaceError("");
                                }}
                                placeholder="e.g. My business"
                                maxLength={60}
                            />
                        </label>
                        {workspaceError && <p className="workspace-modal-error" role="alert">{workspaceError}</p>}
                        <div className="workspace-modal-actions">
                            <button type="button" className="workspace-modal-cancel" onClick={() => setWorkspaceModalOpen(false)}>Cancel</button>
                            <button type="submit" className="workspace-modal-create">Create workspace</button>
                        </div>
                    </form>
                </div>
            )}

            {searchOpen && (
                <div
                    className="search-overlay"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setSearchOpen(false);
                        }
                    }}
                >
                    <div
                        className="search-dialog"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Search leedie"
                    >
                        <div className="search-dialog-input">
                            <Search size={20} />
                            <input
                                autoFocus
                                value={searchTerm}
                                onChange={(event) =>
                                    setSearchTerm(event.target.value)
                                }
                                placeholder="Search pages and workspace..."
                            />
                            <button
                                onClick={() => setSearchOpen(false)}
                                aria-label="Close search"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="search-results">
                            <span className="search-results-label">
                                {searchTerm ? "SEARCH RESULTS" : "QUICK ACCESS"}
                            </span>

                            {searchResults.length > 0 ? (
                                searchResults.map((result) => (
                                    <button
                                        key={result.label}
                                        className="search-result-item"
                                        onClick={() =>
                                            selectPage(result.label)
                                        }
                                    >
                                        <span className="search-result-icon">
                                            <Search size={15} />
                                        </span>
                                        <span>
                                            <strong>{result.label}</strong>
                                            <small>{result.description}</small>
                                        </span>
                                        <ArrowUpRight size={15} />
                                    </button>
                                ))
                            ) : (
                                <div className="search-empty">
                                    <Search size={22} />
                                    <strong>No results found</strong>
                                    <span>
                                        Try another search term.
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="search-dialog-footer">
                            <span>
                                <kbd>ESC</kbd> to close
                            </span>
                            <span>
                                Search across leedie
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
