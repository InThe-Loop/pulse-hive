"use client";

import { useEffect, useMemo, useState } from "react";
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

import Dashboard from "../dashboard/dashboard";
import Inbox from "../inbox/inbox";
import Sales from "../sales/sales";
import Orders from "../orders/orders";
import Customers from "../customers/customers";
import Products from "../products/products";
import Analytics from "../analytics/analytics";
import Setting from "../settings/settings";
import HelpSupport from "../support/help-support";
import AppShellFooter from "./app-shell-footer";

import "../sales/sales.css";
import "../orders/orders.css";
import "../customers/customers.css";
import "../products/products.css";
import "../analytics/analytics.css";
import "../settings/settings.css";
import "../support/help-support.css";
import "./app-shell.css";

const navigation = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Inbox", icon: MessageCircle, count: "8" },
    { label: "Sales", icon: ShoppingBag },
    { label: "Orders", icon: ClipboardList },
    { label: "Customers", icon: Users },
    { label: "Products", icon: Package },
    { label: "Analytics", icon: ChartNoAxesCombined },
];

const searchablePages = [
    { label: "Dashboard", description: "Your business overview" },
    { label: "Inbox", description: "Customer conversations and messages" },
    { label: "Sales", description: "Requests and payment collection" },
    { label: "Orders", description: "Confirmed orders and fulfilment" },
    { label: "Customers", description: "Your customer directory" },
    { label: "Products", description: "Products and catalogue" },
    { label: "Analytics", description: "Revenue and business performance" },
    { label: "Settings", description: "Workspace and account settings" },
    { label: "Profile", description: "Your profile and account details" },
    { label: "Help & support", description: "Guides and support" },
];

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
        page: "Sales",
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
    const [workspaceOpen, setWorkspaceOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState(initialNotifications);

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
        setActivePage(page);
        setMobileOpen(false);
        setSearchOpen(false);
        setNotificationsOpen(false);
        setProfileOpen(false);
        setWorkspaceOpen(false);
    };

    const signOut = () => {
        window.localStorage.removeItem("leedie_demo_session");
        window.localStorage.removeItem("leedie_active_workspace");
        window.location.href = "/login";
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

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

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

                <div className="workspace-wrapper">
                    <button
                        className="workspace-selector"
                        onClick={() => setWorkspaceOpen(!workspaceOpen)}
                    >
                        <div className="workspace-avatar">G</div>

                        {!collapsed && (
                            <>
                                <div className="workspace-info">
                                    <span className="workspace-label">
                                        WORKSPACE
                                    </span>
                                    <strong>Glowa Vee</strong>
                                </div>
                                <ChevronDown size={16} />
                            </>
                        )}
                    </button>

                    {workspaceOpen && !collapsed && (
                        <div className="workspace-dropdown">
                            <div className="dropdown-heading">
                                Your workspace
                            </div>

                            <button className="workspace-option">
                                <span className="workspace-avatar">G</span>
                                <span>Glowa Vee</span>
                                <span className="selected-check">✓</span>
                            </button>

                            <button className="add-workspace">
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
                            <button onClick={() => selectPage("Settings")}>
                                Explore plans
                                <ChevronRight size={15} />
                            </button>
                        </div>
                    )}

                    <div className="sidebar-footer">
                        <div className="user-avatar">DM</div>

                        {!collapsed && (
                            <div className="user-details">
                                <strong>Daniel Mathebula</strong>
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

                        <div className="topbar-menu-wrapper">
                            <button
                                className="icon-button notification-button"
                                aria-label="Notifications"
                                aria-expanded={notificationsOpen}
                                onClick={() => {
                                    setNotificationsOpen(!notificationsOpen);
                                    setProfileOpen(false);
                                }}
                            >
                                <Bell size={19} />
                                {unreadNotifications > 0 && (
                                    <span className="notification-dot" />
                                )}
                            </button>

                            {notificationsOpen && (
                                <div className="topbar-dropdown notification-dropdown">
                                    <div className="dropdown-title-row">
                                        <div>
                                            <strong>Notifications</strong>
                                            <span>
                                                {unreadNotifications} unread
                                            </span>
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
                                                onClick={() =>
                                                    openNotification(
                                                        notification.id,
                                                        notification.page
                                                    )
                                                }
                                            >
                                                <span className="notification-icon">
                                                    <Bell size={15} />
                                                </span>
                                                <span className="notification-copy">
                                                    <strong>
                                                        {notification.title}
                                                    </strong>
                                                    <span>
                                                        {notification.description}
                                                    </span>
                                                    <small>
                                                        {notification.time}
                                                    </small>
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
                                </div>
                            )}
                        </div>

                        <div className="topbar-divider" />

                        <div
                            className="topbar-menu-wrapper profile-menu-wrapper"
                            onMouseEnter={() => setProfileOpen(true)}
                            onMouseLeave={() => setProfileOpen(false)}
                        >
                            <button
                                className="topbar-profile"
                                aria-label="Open profile menu"
                                aria-expanded={profileOpen}
                                onClick={() => {
                                    setProfileOpen(!profileOpen);
                                    setNotificationsOpen(false);
                                }}
                                onFocus={() => setProfileOpen(true)}
                            >
                                <div className="user-avatar user-avatar-small">
                                    DM
                                </div>
                            </button>

                            {profileOpen && (
                                <div className="topbar-dropdown profile-flyout">
                                    <div className="profile-flyout-heading">
                                        <div className="user-avatar">
                                            DM
                                        </div>
                                        <div>
                                            <strong>Daniel Mathebula</strong>
                                            <span>Workspace owner</span>
                                        </div>
                                    </div>

                                    <div className="dropdown-separator" />

                                    <button
                                        onClick={() => selectPage("Profile")}
                                    >
                                        <UserRound size={16} />
                                        My profile
                                    </button>

                                    <button
                                        onClick={() => selectPage("Settings")}
                                    >
                                        <Settings size={16} />
                                        Account settings
                                    </button>

                                    <button
                                        onClick={() =>
                                            selectPage("Help & support")
                                        }
                                    >
                                        <LifeBuoy size={16} />
                                        Help & support
                                    </button>

                                    <button
                                        onClick={() => selectPage("Settings")}
                                    >
                                        <CreditCard size={16} />
                                        Billing
                                    </button>

                                    <div className="dropdown-separator" />

                                    <button
                                        className="profile-signout"
                                        onClick={signOut}
                                    >
                                        <LogOut size={16} />
                                        Sign out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                <div className="page-content">
                    {activePage === "Dashboard" ? (
                        <Dashboard />
                    ) : activePage === "Inbox" ? (
                        <Inbox />
                    ) : activePage === "Sales" ? (
                        <Sales />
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
                        <Setting />
                    ) : activePage === "Help & support" ? (
                        <HelpSupport />
                    ) : (
                        <div className="coming-soon">
                            <div className="coming-soon-icon">
                                <CircleHelp size={25} />
                            </div>
                            <h2>{activePage}</h2>
                            <p>
                                We're getting this part of leedie ready
                                for you.
                            </p>
                            <button onClick={() => selectPage("Dashboard")}>
                                Back to dashboard
                            </button>
                        </div>
                    )}
                </div>
                <AppShellFooter />
            </main>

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
