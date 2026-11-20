"use client";

import { useMemo, useState } from "react";
import {
    ArrowDownLeft,
    ArrowUpRight,
    CalendarDays,
    Check,
    ChevronDown,
    ChevronRight,
    Clock3,
    MessageCircle,
    Plus,
    Search,
    ShoppingBag,
    UserRound,
    Users,
    X,
} from "lucide-react";

type CustomerStatus = "NEW" | "RETURNING" | "VIP" | "INACTIVE";

type CustomerActivity = {
    id: string;
    title: string;
    description: string;
    date: string;
    type: "message" | "request" | "payment" | "created";
};

type Customer = {
    id: string;
    name: string;
    phone: string;
    email: string;
    location: string;
    status: CustomerStatus;
    orders: number;
    totalSpend: number;
    lastActive: string;
    joined: string;
    notes: string;
    tags: string[];
    activity: CustomerActivity[];
};

const initialCustomers: Customer[] = [
    {
        id: "c1",
        name: "Thandi Mokoena",
        phone: "+27 82 456 7890",
        email: "thandi@example.com",
        location: "Johannesburg, Gauteng",
        status: "VIP",
        orders: 8,
        totalSpend: 3240,
        lastActive: "Today",
        joined: "12 Aug 2026",
        notes: "Prefers WhatsApp communication. Interested in skincare bundles.",
        tags: ["Regular", "Skincare"],
        activity: [
            {
                id: "ca1",
                title: "Payment evidence submitted",
                description: "Submitted proof of payment for REQ-1048.",
                date: "Today, 10:42",
                type: "payment",
            },
            {
                id: "ca2",
                title: "New request",
                description: "Requested Night Cream + Glow Capsules Combo.",
                date: "Today, 09:18",
                type: "request",
            },
            {
                id: "ca3",
                title: "WhatsApp conversation",
                description: "Asked about product availability.",
                date: "Yesterday, 14:20",
                type: "message",
            },
        ],
    },
    {
        id: "c2",
        name: "Sarah Nkosi",
        phone: "+27 83 234 5678",
        email: "sarah@example.com",
        location: "Pretoria, Gauteng",
        status: "RETURNING",
        orders: 4,
        totalSpend: 1680,
        lastActive: "Today",
        joined: "24 Sep 2026",
        notes: "Usually purchases during promotions.",
        tags: ["Returning"],
        activity: [
            {
                id: "ca4",
                title: "Payment instructions sent",
                description: "EFT details shared for REQ-1047.",
                date: "Today, 08:55",
                type: "request",
            },
            {
                id: "ca5",
                title: "Request created",
                description: "Night Cream and Glow Capsules.",
                date: "Today, 08:30",
                type: "request",
            },
        ],
    },
    {
        id: "c3",
        name: "Lerato Phiri",
        phone: "+27 72 345 6789",
        email: "lerato@example.com",
        location: "Sandton, Gauteng",
        status: "RETURNING",
        orders: 3,
        totalSpend: 1420,
        lastActive: "Yesterday",
        joined: "03 Oct 2026",
        notes: "",
        tags: ["Skincare"],
        activity: [
            {
                id: "ca6",
                title: "Payment verified",
                description: "Payment manually verified for REQ-1046.",
                date: "Yesterday, 15:20",
                type: "payment",
            },
            {
                id: "ca7",
                title: "Request created",
                description: "Vitamin C Serum.",
                date: "Yesterday, 14:30",
                type: "request",
            },
        ],
    },
    {
        id: "c4",
        name: "Amanda Mthembu",
        phone: "+27 76 987 6543",
        email: "amanda@example.com",
        location: "Midrand, Gauteng",
        status: "NEW",
        orders: 0,
        totalSpend: 0,
        lastActive: "Yesterday",
        joined: "16 Nov 2026",
        notes: "First-time enquiry.",
        tags: ["New lead"],
        activity: [
            {
                id: "ca8",
                title: "Customer added",
                description: "Customer profile created from an enquiry.",
                date: "Yesterday, 11:12",
                type: "created",
            },
        ],
    },
    {
        id: "c5",
        name: "Naledi Dlamini",
        phone: "+27 79 123 4567",
        email: "naledi@example.com",
        location: "Centurion, Gauteng",
        status: "RETURNING",
        orders: 2,
        totalSpend: 780,
        lastActive: "2 days ago",
        joined: "18 Oct 2026",
        notes: "Follow up on rejected payment evidence.",
        tags: ["Follow-up"],
        activity: [
            {
                id: "ca9",
                title: "Payment evidence rejected",
                description: "Payment could not be verified for REQ-1044.",
                date: "15 Nov, 16:30",
                type: "payment",
            },
        ],
    },
    {
        id: "c6",
        name: "Palesa Khumalo",
        phone: "+27 81 555 1234",
        email: "palesa@example.com",
        location: "Roodepoort, Gauteng",
        status: "VIP",
        orders: 6,
        totalSpend: 2760,
        lastActive: "3 days ago",
        joined: "09 Jul 2026",
        notes: "Interested in new product launches.",
        tags: ["VIP", "Regular"],
        activity: [
            {
                id: "ca10",
                title: "Order completed",
                description: "REQ-1043 converted into an order.",
                date: "14 Nov, 12:10",
                type: "request",
            },
        ],
    },
    {
        id: "c7",
        name: "Zanele Ndlovu",
        phone: "+27 84 333 1122",
        email: "zanele@example.com",
        location: "Johannesburg, Gauteng",
        status: "INACTIVE",
        orders: 1,
        totalSpend: 430,
        lastActive: "38 days ago",
        joined: "10 Sep 2026",
        notes: "",
        tags: [],
        activity: [
            {
                id: "ca11",
                title: "Customer added",
                description: "Profile created from WhatsApp enquiry.",
                date: "10 Sep, 09:30",
                type: "created",
            },
        ],
    },
];

const filters = [
    { label: "All customers", value: "ALL" },
    { label: "New", value: "NEW" },
    { label: "Returning", value: "RETURNING" },
    { label: "VIP", value: "VIP" },
    { label: "Inactive", value: "INACTIVE" },
];

const statusLabels: Record<CustomerStatus, string> = {
    NEW: "New",
    RETURNING: "Returning",
    VIP: "VIP",
    INACTIVE: "Inactive",
};

function formatCurrency(value: number) {
    return new Intl.NumberFormat("en-ZA", {
        style: "currency",
        currency: "ZAR",
        maximumFractionDigits: 0,
    }).format(value);
}

function initials(name: string) {
    return name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

function customerStatusClass(status: CustomerStatus) {
    return `customers-status customers-status-${status.toLowerCase()}`;
}

export default function Customers() {
    const [customers, setCustomers] =
        useState<Customer[]>(initialCustomers);
    const [activeFilter, setActiveFilter] = useState("ALL");
    const [search, setSearch] = useState("");
    const [selectedCustomer, setSelectedCustomer] =
        useState<Customer | null>(null);
    const [createOpen, setCreateOpen] = useState(false);

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [location, setLocation] = useState("");
    const [notes, setNotes] = useState("");
    const [formError, setFormError] = useState("");

    const filteredCustomers = useMemo(() => {
        const query = search.trim().toLowerCase();

        return customers.filter((customer) => {
            const matchesFilter =
                activeFilter === "ALL" ||
                customer.status === activeFilter;

            const matchesSearch =
                !query ||
                customer.name.toLowerCase().includes(query) ||
                customer.phone.toLowerCase().includes(query) ||
                customer.email.toLowerCase().includes(query) ||
                customer.location.toLowerCase().includes(query);

            return matchesFilter && matchesSearch;
        });
    }, [customers, activeFilter, search]);

    const totalSpend = customers.reduce(
        (total, customer) => total + customer.totalSpend,
        0,
    );

    const returningCount = customers.filter(
        (customer) =>
            customer.status === "RETURNING" || customer.status === "VIP",
    ).length;

    const newCount = customers.filter(
        (customer) => customer.status === "NEW",
    ).length;

    const vipCount = customers.filter(
        (customer) => customer.status === "VIP",
    ).length;

    const resetForm = () => {
        setName("");
        setPhone("");
        setEmail("");
        setLocation("");
        setNotes("");
        setFormError("");
    };

    const closeCreate = () => {
        setCreateOpen(false);
        resetForm();
    };

    const createCustomer = () => {
        if (!name.trim() || !phone.trim()) {
            setFormError("Customer name and WhatsApp number are required.");
            return;
        }

        const duplicate = customers.some(
            (customer) =>
                customer.phone.replace(/\s/g, "") ===
                phone.trim().replace(/\s/g, ""),
        );

        if (duplicate) {
            setFormError("A customer with this phone number already exists.");
            return;
        }

        const now = new Date();
        const customer: Customer = {
            id: `customer-${Date.now()}`,
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            location: location.trim(),
            status: "NEW",
            orders: 0,
            totalSpend: 0,
            lastActive: "Just now",
            joined: now.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }),
            notes: notes.trim(),
            tags: ["New lead"],
            activity: [
                {
                    id: `activity-${Date.now()}`,
                    title: "Customer added",
                    description: "Customer profile created manually.",
                    date: "Just now",
                    type: "created",
                },
            ],
        };

        setCustomers((current) => [customer, ...current]);
        setActiveFilter("ALL");
        setSearch("");
        closeCreate();
        setSelectedCustomer(customer);
    };

    const updateCustomer = (
        id: string,
        updater: (customer: Customer) => Customer,
    ) => {
        setCustomers((current) =>
            current.map((customer) =>
                customer.id === id ? updater(customer) : customer,
            ),
        );

        setSelectedCustomer((current) =>
            current?.id === id ? updater(current) : current,
        );
    };

    const saveNotes = (customer: Customer, value: string) => {
        updateCustomer(customer.id, (current) => ({
            ...current,
            notes: value,
        }));
    };

    const changeStatus = (
        customer: Customer,
        status: CustomerStatus,
    ) => {
        updateCustomer(customer.id, (current) => ({
            ...current,
            status,
        }));
    };

    return (
        <div className="customers-page">
            <div className="customers-heading">
                <div>
                    <div className="customers-eyebrow">
                        RELATIONSHIP MANAGEMENT
                    </div>
                    <h1>Customers</h1>
                    <p>
                        Get to know your customers and keep every relationship
                        moving.
                    </p>
                </div>

                <button
                    className="customers-primary-button"
                    onClick={() => setCreateOpen(true)}
                >
                    <Plus size={18} />
                    Add customer
                </button>
            </div>

            <div className="customers-metrics">
                <div className="customers-metric-card">
                    <div className="customers-metric-top">
                        <span>Total customers</span>
                        <span className="customers-metric-icon purple">
                            <Users size={18} />
                        </span>
                    </div>
                    <strong>{customers.length}</strong>
                    <small>Customer profiles</small>
                </div>

                <div className="customers-metric-card">
                    <div className="customers-metric-top">
                        <span>Returning customers</span>
                        <span className="customers-metric-icon green">
                            <ArrowUpRight size={18} />
                        </span>
                    </div>
                    <strong>{returningCount}</strong>
                    <small>Customers with previous purchases</small>
                </div>

                <div className="customers-metric-card">
                    <div className="customers-metric-top">
                        <span>New customers</span>
                        <span className="customers-metric-icon blue">
                            <UserRound size={18} />
                        </span>
                    </div>
                    <strong>{newCount}</strong>
                    <small>Newly added profiles</small>
                </div>

                <div className="customers-metric-card">
                    <div className="customers-metric-top">
                        <span>Customer lifetime spend</span>
                        <span className="customers-metric-icon orange">
                            <ShoppingBag size={18} />
                        </span>
                    </div>
                    <strong>{formatCurrency(totalSpend)}</strong>
                    <small>{vipCount} VIP customers</small>
                </div>
            </div>

            <section className="customers-list-section">
                <div className="customers-list-heading">
                    <div>
                        <h2>Customer directory</h2>
                        <p>All your customer relationships in one place.</p>
                    </div>
                    <div className="customers-directory-count">
                        <Users size={16} />
                        {customers.length} profiles
                    </div>
                </div>

                <div className="customers-toolbar">
                    <div className="customers-search">
                        <Search size={17} />
                        <input
                            type="search"
                            placeholder="Search name, phone or email..."
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                        />
                        {search && (
                            <button
                                aria-label="Clear search"
                                onClick={() => setSearch("")}
                            >
                                <X size={15} />
                            </button>
                        )}
                    </div>
                    <div className="customers-sort">
                        <CalendarDays size={16} />
                        <span>Recently active</span>
                        <ChevronDown size={15} />
                    </div>
                </div>

                <div className="customers-tabs">
                    {filters.map((filter) => {
                        const count =
                            filter.value === "ALL"
                                ? customers.length
                                : customers.filter(
                                      (customer) =>
                                          customer.status === filter.value,
                                  ).length;

                        return (
                            <button
                                key={filter.value}
                                className={
                                    activeFilter === filter.value
                                        ? "customers-tab customers-tab-active"
                                        : "customers-tab"
                                }
                                onClick={() => setActiveFilter(filter.value)}
                            >
                                {filter.label}
                                <span>{count}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="customers-table-wrap">
                    <table className="customers-table">
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Contact</th>
                                <th>Customer type</th>
                                <th>Orders</th>
                                <th>Total spend</th>
                                <th>Last active</th>
                                <th aria-label="View" />
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCustomers.map((customer) => (
                                <tr
                                    key={customer.id}
                                    onClick={() =>
                                        setSelectedCustomer(customer)
                                    }
                                >
                                    <td>
                                        <div className="customers-name-cell">
                                            <div className="customers-avatar">
                                                {initials(customer.name)}
                                            </div>
                                            <div>
                                                <strong>{customer.name}</strong>
                                                <span>
                                                    Joined {customer.joined}
                                                </span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="customers-contact-cell">
                                            <strong>{customer.phone}</strong>
                                            <span>
                                                {customer.email ||
                                                    "No email added"}
                                            </span>
                                        </div>
                                    </td>
                                    <td>
                                        <span
                                            className={customerStatusClass(
                                                customer.status,
                                            )}
                                        >
                                            {statusLabels[customer.status]}
                                        </span>
                                    </td>
                                    <td>
                                        <strong className="customers-order-count">
                                            {customer.orders}
                                        </strong>
                                    </td>
                                    <td>
                                        <strong className="customers-spend">
                                            {formatCurrency(
                                                customer.totalSpend,
                                            )}
                                        </strong>
                                    </td>
                                    <td>
                                        <span className="customers-last-active">
                                            {customer.lastActive}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="customers-row-action"
                                            aria-label={`View ${customer.name}`}
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                setSelectedCustomer(customer);
                                            }}
                                        >
                                            <ChevronRight size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredCustomers.length === 0 && (
                        <div className="customers-empty-state">
                            <div className="customers-empty-icon">
                                <Users size={24} />
                            </div>
                            <h3>No customers found</h3>
                            <p>
                                Try another search or change your customer
                                filter.
                            </p>
                            <button
                                onClick={() => {
                                    setSearch("");
                                    setActiveFilter("ALL");
                                }}
                            >
                                Clear filters
                            </button>
                        </div>
                    )}
                </div>

                <div className="customers-table-footer">
                    <span>
                        Showing {filteredCustomers.length} of{" "}
                        {customers.length} customers
                    </span>
                    <span>Demo data · Changes are stored in this session</span>
                </div>
            </section>

            {createOpen && (
                <div
                    className="customers-drawer-backdrop"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            closeCreate();
                        }
                    }}
                >
                    <aside className="customers-drawer">
                        <div className="customers-drawer-header">
                            <div>
                                <span className="customers-drawer-eyebrow">
                                    CUSTOMER DIRECTORY
                                </span>
                                <h2>Add customer</h2>
                                <p>Create a customer profile for your workspace.</p>
                            </div>
                            <button
                                className="customers-icon-button"
                                onClick={closeCreate}
                                aria-label="Close drawer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="customers-drawer-body">
                            <div className="customers-form-section">
                                <div className="customers-form-title">
                                    <span>01</span>
                                    <div>
                                        <h3>Contact information</h3>
                                        <p>How can you reach this customer?</p>
                                    </div>
                                </div>

                                <label className="customers-field">
                                    <span>Full name *</span>
                                    <input
                                        value={name}
                                        onChange={(event) =>
                                            setName(event.target.value)
                                        }
                                        placeholder="e.g. Thandi Mokoena"
                                    />
                                </label>

                                <label className="customers-field">
                                    <span>WhatsApp number *</span>
                                    <input
                                        value={phone}
                                        onChange={(event) =>
                                            setPhone(event.target.value)
                                        }
                                        placeholder="+27 82 000 0000"
                                    />
                                </label>

                                <label className="customers-field">
                                    <span>Email address</span>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(event) =>
                                            setEmail(event.target.value)
                                        }
                                        placeholder="customer@example.com"
                                    />
                                </label>

                                <label className="customers-field">
                                    <span>Location</span>
                                    <input
                                        value={location}
                                        onChange={(event) =>
                                            setLocation(event.target.value)
                                        }
                                        placeholder="City, province"
                                    />
                                </label>
                            </div>

                            <div className="customers-form-section">
                                <div className="customers-form-title">
                                    <span>02</span>
                                    <div>
                                        <h3>Customer notes</h3>
                                        <p>
                                            Add useful context for future
                                            conversations.
                                        </p>
                                    </div>
                                </div>

                                <label className="customers-field">
                                    <span>Internal notes</span>
                                    <textarea
                                        rows={4}
                                        value={notes}
                                        onChange={(event) =>
                                            setNotes(event.target.value)
                                        }
                                        placeholder="Preferences, interests or follow-up reminders..."
                                    />
                                </label>
                            </div>

                            {formError && (
                                <div className="customers-form-error">
                                    {formError}
                                </div>
                            )}
                        </div>

                        <div className="customers-drawer-footer">
                            <button
                                className="customers-secondary-button"
                                onClick={closeCreate}
                            >
                                Cancel
                            </button>
                            <button
                                className="customers-primary-button"
                                onClick={createCustomer}
                            >
                                Add customer
                                <Plus size={17} />
                            </button>
                        </div>
                    </aside>
                </div>
            )}

            {selectedCustomer && (
                <div
                    className="customers-drawer-backdrop"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setSelectedCustomer(null);
                        }
                    }}
                >
                    <aside className="customers-drawer">
                        <div className="customers-drawer-header">
                            <div>
                                <span className="customers-drawer-eyebrow">
                                    CUSTOMER PROFILE
                                </span>
                                <h2>Customer details</h2>
                                <p>
                                    Customer since {selectedCustomer.joined}
                                </p>
                            </div>
                            <button
                                className="customers-icon-button"
                                onClick={() => setSelectedCustomer(null)}
                                aria-label="Close drawer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="customers-drawer-body">
                            <div className="customers-profile">
                                <div className="customers-avatar customers-avatar-large">
                                    {initials(selectedCustomer.name)}
                                </div>
                                <h3>{selectedCustomer.name}</h3>
                                <span
                                    className={customerStatusClass(
                                        selectedCustomer.status,
                                    )}
                                >
                                    {statusLabels[selectedCustomer.status]}
                                </span>
                                <div className="customers-profile-contact">
                                    <span>
                                        <MessageCircle size={15} />
                                        {selectedCustomer.phone}
                                    </span>
                                    {selectedCustomer.email && (
                                        <span>
                                            {selectedCustomer.email}
                                        </span>
                                    )}
                                    {selectedCustomer.location && (
                                        <span>
                                            {selectedCustomer.location}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="customers-profile-metrics">
                                <div>
                                    <span>Total orders</span>
                                    <strong>{selectedCustomer.orders}</strong>
                                </div>
                                <div>
                                    <span>Total spend</span>
                                    <strong>
                                        {formatCurrency(
                                            selectedCustomer.totalSpend,
                                        )}
                                    </strong>
                                </div>
                            </div>

                            <section className="customers-detail-section">
                                <div className="customers-detail-heading">
                                    <h3>Customer type</h3>
                                </div>
                                <label className="customers-field">
                                    <select
                                        value={selectedCustomer.status}
                                        onChange={(event) =>
                                            changeStatus(
                                                selectedCustomer,
                                                event.target
                                                    .value as CustomerStatus,
                                            )
                                        }
                                    >
                                        <option value="NEW">New</option>
                                        <option value="RETURNING">
                                            Returning
                                        </option>
                                        <option value="VIP">VIP</option>
                                        <option value="INACTIVE">
                                            Inactive
                                        </option>
                                    </select>
                                </label>
                            </section>

                            <section className="customers-detail-section">
                                <div className="customers-detail-heading">
                                    <h3>Tags</h3>
                                </div>
                                <div className="customers-tags">
                                    {selectedCustomer.tags.length > 0 ? (
                                        selectedCustomer.tags.map((tag) => (
                                            <span key={tag}>{tag}</span>
                                        ))
                                    ) : (
                                        <span className="customers-no-tags">
                                            No tags added
                                        </span>
                                    )}
                                </div>
                            </section>

                            <section className="customers-detail-section">
                                <div className="customers-detail-heading">
                                    <h3>Internal notes</h3>
                                </div>
                                <textarea
                                    className="customers-notes-input"
                                    rows={4}
                                    value={selectedCustomer.notes}
                                    onChange={(event) =>
                                        saveNotes(
                                            selectedCustomer,
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Add notes about this customer..."
                                />
                            </section>

                            <section className="customers-detail-section">
                                <div className="customers-detail-heading">
                                    <h3>Recent activity</h3>
                                    <span>
                                        {selectedCustomer.activity.length} events
                                    </span>
                                </div>

                                <div className="customers-activity-list">
                                    {selectedCustomer.activity.map(
                                        (activity) => (
                                            <div
                                                className="customers-activity-item"
                                                key={activity.id}
                                            >
                                                <div
                                                    className={`customers-activity-icon customers-activity-${activity.type}`}
                                                >
                                                    {activity.type ===
                                                    "message" ? (
                                                        <MessageCircle
                                                            size={15}
                                                        />
                                                    ) : activity.type ===
                                                      "payment" ? (
                                                        <Check size={15} />
                                                    ) : activity.type ===
                                                      "request" ? (
                                                        <ShoppingBag
                                                            size={15}
                                                        />
                                                    ) : (
                                                        <UserRound size={15} />
                                                    )}
                                                </div>
                                                <div>
                                                    <strong>
                                                        {activity.title}
                                                    </strong>
                                                    <p>
                                                        {activity.description}
                                                    </p>
                                                    <span>{activity.date}</span>
                                                </div>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </section>
                        </div>

                        <div className="customers-drawer-footer">
                            <button
                                className="customers-secondary-button"
                                onClick={() => setSelectedCustomer(null)}
                            >
                                Close
                            </button>
                            <button
                                className="customers-primary-button"
                                onClick={() => setSelectedCustomer(null)}
                            >
                                <MessageCircle size={16} />
                                Open conversation
                            </button>
                        </div>
                    </aside>
                </div>
            )}
        </div>
    );
}