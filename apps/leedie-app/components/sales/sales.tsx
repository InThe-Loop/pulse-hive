"use client";

import { useMemo, useState } from "react";
import {
    ArrowDownLeft,
    ArrowRight,
    ArrowUpRight,
    CalendarDays,
    Check,
    CheckCircle2,
    ChevronDown,
    ChevronRight,
    Clock3,
    FileText,
    Filter,
    MessageCircle,
    MoreHorizontal,
    Package,
    Plus,
    Search,
    ShoppingBag,
    SlidersHorizontal,
    UserRound,
    X,
    XCircle,
} from "lucide-react";

type RequestStatus =
    | "NEW"
    | "AWAITING_PAYMENT"
    | "PAYMENT_REVIEW"
    | "PAYMENT_ISSUE"
    | "READY_FOR_ORDER"
    | "CONVERTED"
    | "CANCELLED";

type PaymentStatus =
    | "NOT_SUBMITTED"
    | "SUBMITTED"
    | "UNDER_REVIEW"
    | "VERIFIED"
    | "REJECTED"
    | "PARTIALLY_PAID"
    | "REFUNDED";

type RequestItem = {
    id: string;
    name: string;
    quantity: number;
    price: number;
};

type Activity = {
    id: string;
    title: string;
    description: string;
    date: string;
    type: "created" | "payment" | "status" | "converted";
};

type SalesRequest = {
    id: string;
    reference: string;
    customer: string;
    phone: string;
    email: string;
    items: RequestItem[];
    deliveryFee: number;
    status: RequestStatus;
    paymentStatus: PaymentStatus;
    paymentReference: string;
    notes: string;
    createdAt: string;
    activity: Activity[];
};

type Product = {
    id: string;
    name: string;
    price: number;
};

const products: Product[] = [
    { id: "p1", name: "Glowa Vee Night Cream", price: 250 },
    { id: "p2", name: "Glowa Vee Glow Capsules", price: 200 },
    { id: "p3", name: "Glowa Vee Facial Cleanser", price: 180 },
    { id: "p4", name: "Glowa Vee Vitamin C Serum", price: 320 },
    { id: "p5", name: "Night Cream + Glow Capsules Combo", price: 350 },
];

const initialRequests: SalesRequest[] = [
    {
        id: "1",
        reference: "REQ-1048",
        customer: "Thandi Mokoena",
        phone: "+27 82 456 7890",
        email: "thandi@example.com",
        items: [
            {
                id: "i1",
                name: "Night Cream + Glow Capsules Combo",
                quantity: 1,
                price: 350,
            },
        ],
        deliveryFee: 80,
        status: "PAYMENT_REVIEW",
        paymentStatus: "SUBMITTED",
        paymentReference: "GLV-1048",
        notes: "Customer sent proof of payment via WhatsApp.",
        createdAt: "17 Nov 2026",
        activity: [
            {
                id: "a1",
                title: "Proof of payment received",
                description: "Customer submitted payment evidence.",
                date: "Today, 10:42",
                type: "payment",
            },
            {
                id: "a2",
                title: "Request created",
                description: "Request created from WhatsApp conversation.",
                date: "Today, 09:18",
                type: "created",
            },
        ],
    },
    {
        id: "2",
        reference: "REQ-1047",
        customer: "Sarah Nkosi",
        phone: "+27 83 234 5678",
        email: "sarah@example.com",
        items: [
            {
                id: "i2",
                name: "Glowa Vee Night Cream",
                quantity: 1,
                price: 250,
            },
            {
                id: "i3",
                name: "Glowa Vee Glow Capsules",
                quantity: 1,
                price: 200,
            },
        ],
        deliveryFee: 80,
        status: "AWAITING_PAYMENT",
        paymentStatus: "NOT_SUBMITTED",
        paymentReference: "GLV-1047",
        notes: "Customer requested EFT payment details.",
        createdAt: "17 Nov 2026",
        activity: [
            {
                id: "a3",
                title: "Payment instructions sent",
                description: "EFT instructions shared with customer.",
                date: "Today, 08:55",
                type: "status",
            },
            {
                id: "a4",
                title: "Request created",
                description: "Request created from WhatsApp conversation.",
                date: "Today, 08:30",
                type: "created",
            },
        ],
    },
    {
        id: "3",
        reference: "REQ-1046",
        customer: "Lerato Phiri",
        phone: "+27 72 345 6789",
        email: "lerato@example.com",
        items: [
            {
                id: "i4",
                name: "Glowa Vee Vitamin C Serum",
                quantity: 1,
                price: 320,
            },
        ],
        deliveryFee: 80,
        status: "READY_FOR_ORDER",
        paymentStatus: "VERIFIED",
        paymentReference: "GLV-1046",
        notes: "Payment checked against bank statement.",
        createdAt: "16 Nov 2026",
        activity: [
            {
                id: "a5",
                title: "Payment verified",
                description: "Payment manually verified by workspace owner.",
                date: "Yesterday, 15:20",
                type: "payment",
            },
            {
                id: "a6",
                title: "Proof of payment received",
                description: "Customer submitted payment evidence.",
                date: "Yesterday, 14:50",
                type: "payment",
            },
        ],
    },
    {
        id: "4",
        reference: "REQ-1045",
        customer: "Amanda Mthembu",
        phone: "+27 76 987 6543",
        email: "amanda@example.com",
        items: [
            {
                id: "i5",
                name: "Glowa Vee Facial Cleanser",
                quantity: 2,
                price: 180,
            },
        ],
        deliveryFee: 80,
        status: "NEW",
        paymentStatus: "NOT_SUBMITTED",
        paymentReference: "GLV-1045",
        notes: "",
        createdAt: "16 Nov 2026",
        activity: [
            {
                id: "a7",
                title: "Request created",
                description: "New customer request received.",
                date: "Yesterday, 11:12",
                type: "created",
            },
        ],
    },
    {
        id: "5",
        reference: "REQ-1044",
        customer: "Naledi Dlamini",
        phone: "+27 79 123 4567",
        email: "naledi@example.com",
        items: [
            {
                id: "i6",
                name: "Glowa Vee Night Cream",
                quantity: 1,
                price: 250,
            },
        ],
        deliveryFee: 80,
        status: "PAYMENT_ISSUE",
        paymentStatus: "REJECTED",
        paymentReference: "GLV-1044",
        notes: "The submitted proof does not show a completed transaction.",
        createdAt: "15 Nov 2026",
        activity: [
            {
                id: "a8",
                title: "Payment evidence rejected",
                description: "Transaction could not be verified.",
                date: "15 Nov, 16:30",
                type: "payment",
            },
            {
                id: "a9",
                title: "Proof of payment received",
                description: "Customer submitted payment evidence.",
                date: "15 Nov, 15:45",
                type: "payment",
            },
        ],
    },
    {
        id: "6",
        reference: "REQ-1043",
        customer: "Palesa Khumalo",
        phone: "+27 81 555 1234",
        email: "palesa@example.com",
        items: [
            {
                id: "i7",
                name: "Night Cream + Glow Capsules Combo",
                quantity: 1,
                price: 350,
            },
        ],
        deliveryFee: 80,
        status: "CONVERTED",
        paymentStatus: "VERIFIED",
        paymentReference: "GLV-1043",
        notes: "Converted to order after payment verification.",
        createdAt: "14 Nov 2026",
        activity: [
            {
                id: "a10",
                title: "Converted to order",
                description: "Order ORD-2031 created.",
                date: "14 Nov, 12:10",
                type: "converted",
            },
            {
                id: "a11",
                title: "Payment verified",
                description: "Payment manually verified.",
                date: "14 Nov, 11:50",
                type: "payment",
            },
        ],
    },
];

const requestStatusLabels: Record<RequestStatus, string> = {
    NEW: "New",
    AWAITING_PAYMENT: "Awaiting payment",
    PAYMENT_REVIEW: "Payment review",
    PAYMENT_ISSUE: "Payment issue",
    READY_FOR_ORDER: "Ready for order",
    CONVERTED: "Converted",
    CANCELLED: "Cancelled",
};

const paymentStatusLabels: Record<PaymentStatus, string> = {
    NOT_SUBMITTED: "Not submitted",
    SUBMITTED: "Evidence submitted",
    UNDER_REVIEW: "Under review",
    VERIFIED: "Verified",
    REJECTED: "Rejected",
    PARTIALLY_PAID: "Partially paid",
    REFUNDED: "Refunded",
};

const statusFilters = [
    { label: "All requests", value: "ALL" },
    { label: "New", value: "NEW" },
    { label: "Awaiting payment", value: "AWAITING_PAYMENT" },
    { label: "Payment review", value: "PAYMENT_REVIEW" },
    { label: "Payment issue", value: "PAYMENT_ISSUE" },
    { label: "Ready for order", value: "READY_FOR_ORDER" },
    { label: "Converted", value: "CONVERTED" },
];

function formatCurrency(amount: number) {
    return new Intl.NumberFormat("en-ZA", {
        style: "currency",
        currency: "ZAR",
        maximumFractionDigits: 2,
    }).format(amount);
}

function getRequestTotal(request: SalesRequest) {
    return (
        request.items.reduce(
            (total, item) => total + item.price * item.quantity,
            0,
        ) + request.deliveryFee
    );
}

function getStatusClass(status: RequestStatus) {
    return `sales-status sales-status-${status.toLowerCase().replaceAll("_", "-")}`;
}

function getPaymentClass(status: PaymentStatus) {
    return `sales-payment sales-payment-${status.toLowerCase().replaceAll("_", "-")}`;
}

function getInitials(name: string) {
    return name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

export default function Sales() {
    const [requests, setRequests] = useState<SalesRequest[]>(initialRequests);
    const [activeFilter, setActiveFilter] = useState("ALL");
    const [search, setSearch] = useState("");
    const [createOpen, setCreateOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] =
        useState<SalesRequest | null>(null);

    const [customer, setCustomer] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [selectedProduct, setSelectedProduct] = useState(products[0].id);
    const [quantity, setQuantity] = useState(1);
    const [items, setItems] = useState<RequestItem[]>([]);
    const [deliveryFee, setDeliveryFee] = useState("80");
    const [notes, setNotes] = useState("");
    const [formError, setFormError] = useState("");

    const filteredRequests = useMemo(() => {
        const query = search.trim().toLowerCase();

        return requests.filter((request) => {
            const matchesFilter =
                activeFilter === "ALL" || request.status === activeFilter;

            const matchesSearch =
                !query ||
                request.reference.toLowerCase().includes(query) ||
                request.customer.toLowerCase().includes(query) ||
                request.phone.toLowerCase().includes(query) ||
                request.items.some((item) =>
                    item.name.toLowerCase().includes(query),
                );

            return matchesFilter && matchesSearch;
        });
    }, [requests, activeFilter, search]);

    const totalValue = requests
        .filter((request) => request.status !== "CANCELLED")
        .reduce((total, request) => total + getRequestTotal(request), 0);

    const awaitingPayment = requests.filter(
        (request) => request.status === "AWAITING_PAYMENT",
    ).length;

    const paymentReviews = requests.filter(
        (request) => request.status === "PAYMENT_REVIEW",
    ).length;

    const readyToConvert = requests.filter(
        (request) => request.status === "READY_FOR_ORDER",
    ).length;

    const resetForm = () => {
        setCustomer("");
        setPhone("");
        setEmail("");
        setSelectedProduct(products[0].id);
        setQuantity(1);
        setItems([]);
        setDeliveryFee("80");
        setNotes("");
        setFormError("");
    };

    const closeCreate = () => {
        setCreateOpen(false);
        resetForm();
    };

    const addItem = () => {
        const product = products.find((item) => item.id === selectedProduct);

        if (!product || quantity < 1) {
            return;
        }

        setItems((current) => [
            ...current,
            {
                id: `item-${Date.now()}-${current.length}`,
                name: product.name,
                quantity,
                price: product.price,
            },
        ]);

        setQuantity(1);
    };

    const removeItem = (id: string) => {
        setItems((current) => current.filter((item) => item.id !== id));
    };

    const createRequest = () => {
        if (!customer.trim() || !phone.trim()) {
            setFormError("Add the customer's name and phone number.");
            return;
        }

        if (items.length === 0) {
            setFormError("Add at least one product to this request.");
            return;
        }

        const now = new Date();
        const reference = `REQ-${1050 + requests.length}`;
        const request: SalesRequest = {
            id: `request-${Date.now()}`,
            reference,
            customer: customer.trim(),
            phone: phone.trim(),
            email: email.trim(),
            items,
            deliveryFee: Math.max(0, Number(deliveryFee) || 0),
            status: "NEW",
            paymentStatus: "NOT_SUBMITTED",
            paymentReference: reference.replace("REQ", "GLV"),
            notes: notes.trim(),
            createdAt: now.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }),
            activity: [
                {
                    id: `activity-${Date.now()}`,
                    title: "Request created",
                    description: "Request created manually in leedie.",
                    date: "Just now",
                    type: "created",
                },
            ],
        };

        setRequests((current) => [request, ...current]);
        setActiveFilter("ALL");
        setSearch("");
        closeCreate();
        setSelectedRequest(request);
    };

    const updateRequest = (
        id: string,
        updater: (request: SalesRequest) => SalesRequest,
    ) => {
        setRequests((current) =>
            current.map((request) =>
                request.id === id ? updater(request) : request,
            ),
        );

        setSelectedRequest((current) =>
            current?.id === id ? updater(current) : current,
        );
    };

    const addActivity = (
        request: SalesRequest,
        title: string,
        description: string,
        type: Activity["type"],
    ): Activity => ({
        id: `activity-${Date.now()}`,
        title,
        description,
        date: "Just now",
        type,
    });

    const markAwaitingPayment = (request: SalesRequest) => {
        updateRequest(request.id, (current) => ({
            ...current,
            status: "AWAITING_PAYMENT",
            activity: [
                addActivity(
                    current,
                    "Payment instructions sent",
                    "Payment instructions marked as sent to the customer.",
                    "status",
                ),
                ...current.activity,
            ],
        }));
    };

    const markEvidenceReceived = (request: SalesRequest) => {
        updateRequest(request.id, (current) => ({
            ...current,
            status: "PAYMENT_REVIEW",
            paymentStatus: "SUBMITTED",
            activity: [
                addActivity(
                    current,
                    "Proof of payment received",
                    "Payment evidence marked as received. Verification is still required.",
                    "payment",
                ),
                ...current.activity,
            ],
        }));
    };

    const verifyPayment = (request: SalesRequest) => {
        updateRequest(request.id, (current) => ({
            ...current,
            status: "READY_FOR_ORDER",
            paymentStatus: "VERIFIED",
            activity: [
                addActivity(
                    current,
                    "Payment verified",
                    "Payment manually verified against the business bank account.",
                    "payment",
                ),
                ...current.activity,
            ],
        }));
    };

    const rejectPayment = (request: SalesRequest) => {
        updateRequest(request.id, (current) => ({
            ...current,
            status: "PAYMENT_ISSUE",
            paymentStatus: "REJECTED",
            activity: [
                addActivity(
                    current,
                    "Payment evidence rejected",
                    "Payment evidence rejected after manual review.",
                    "payment",
                ),
                ...current.activity,
            ],
        }));
    };

    const convertToOrder = (request: SalesRequest) => {
        updateRequest(request.id, (current) => ({
            ...current,
            status: "CONVERTED",
            activity: [
                addActivity(
                    current,
                    "Converted to order",
                    `Order created from ${current.reference}.`,
                    "converted",
                ),
                ...current.activity,
            ],
        }));
    };

    const cancelRequest = (request: SalesRequest) => {
        updateRequest(request.id, (current) => ({
            ...current,
            status: "CANCELLED",
            activity: [
                addActivity(
                    current,
                    "Request cancelled",
                    "Request cancelled by workspace owner.",
                    "status",
                ),
                ...current.activity,
            ],
        }));
    };

    const formTotal =
        items.reduce(
            (total, item) => total + item.price * item.quantity,
            0,
        ) + Math.max(0, Number(deliveryFee) || 0);

    return (
        <div className="sales-page">
            <div className="sales-heading">
                <div>
                    <div className="sales-eyebrow">COMMERCE MANAGEMENT</div>
                    <h1>Sales & requests</h1>
                    <p>
                        Keep track of customer requests, payments and
                        completed sales.
                    </p>
                </div>

                <button
                    className="sales-primary-button"
                    onClick={() => setCreateOpen(true)}
                >
                    <Plus size={18} />
                    Create request
                </button>
            </div>

            <div className="sales-metrics">
                <div className="sales-metric-card">
                    <div className="sales-metric-top">
                        <span>Total request value</span>
                        <span className="sales-metric-icon purple">
                            <ShoppingBag size={18} />
                        </span>
                    </div>
                    <strong>{formatCurrency(totalValue)}</strong>
                    <small>
                        <ArrowUpRight size={14} />
                        Across {requests.length} requests
                    </small>
                </div>

                <div className="sales-metric-card">
                    <div className="sales-metric-top">
                        <span>Awaiting payment</span>
                        <span className="sales-metric-icon orange">
                            <Clock3 size={18} />
                        </span>
                    </div>
                    <strong>{awaitingPayment}</strong>
                    <small>Requests waiting for payment</small>
                </div>

                <div className="sales-metric-card">
                    <div className="sales-metric-top">
                        <span>Payment review</span>
                        <span className="sales-metric-icon blue">
                            <FileText size={18} />
                        </span>
                    </div>
                    <strong>{paymentReviews}</strong>
                    <small>Evidence requiring your attention</small>
                </div>

                <div className="sales-metric-card">
                    <div className="sales-metric-top">
                        <span>Ready for order</span>
                        <span className="sales-metric-icon green">
                            <CheckCircle2 size={18} />
                        </span>
                    </div>
                    <strong>{readyToConvert}</strong>
                    <small>Verified and ready to convert</small>
                </div>
            </div>

            <div className="sales-list-section">
                <div className="sales-list-heading">
                    <div>
                        <h2>Customer requests</h2>
                        <p>Manage every sale from first enquiry to order.</p>
                    </div>

                    <button className="sales-filter-button">
                        <SlidersHorizontal size={16} />
                        <span>Filters</span>
                    </button>
                </div>

                <div className="sales-toolbar">
                    <div className="sales-search">
                        <Search size={17} />
                        <input
                            type="search"
                            placeholder="Search requests, customers or products..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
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

                    <div className="sales-sort-label">
                        <CalendarDays size={16} />
                        <span>Latest first</span>
                        <ChevronDown size={15} />
                    </div>
                </div>

                <div className="sales-tabs">
                    {statusFilters.map((filter) => {
                        const count =
                            filter.value === "ALL"
                                ? requests.length
                                : requests.filter(
                                      (request) =>
                                          request.status === filter.value,
                                  ).length;

                        return (
                            <button
                                key={filter.value}
                                className={
                                    activeFilter === filter.value
                                        ? "sales-tab sales-tab-active"
                                        : "sales-tab"
                                }
                                onClick={() => setActiveFilter(filter.value)}
                            >
                                {filter.label}
                                <span>{count}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="sales-table-wrap">
                    <table className="sales-table">
                        <thead>
                            <tr>
                                <th>Request</th>
                                <th>Customer</th>
                                <th>Items</th>
                                <th>Request status</th>
                                <th>Payment</th>
                                <th>Amount</th>
                                <th aria-label="Actions" />
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRequests.map((request) => (
                                <tr
                                    key={request.id}
                                    onClick={() =>
                                        setSelectedRequest(request)
                                    }
                                >
                                    <td>
                                        <div className="sales-reference">
                                            <strong>{request.reference}</strong>
                                            <span>{request.createdAt}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="sales-customer-cell">
                                            <div className="sales-customer-avatar">
                                                {getInitials(request.customer)}
                                            </div>
                                            <div>
                                                <strong>{request.customer}</strong>
                                                <span>{request.phone}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="sales-items-cell">
                                            <strong>
                                                {request.items.length}{" "}
                                                {request.items.length === 1
                                                    ? "item"
                                                    : "items"}
                                            </strong>
                                            <span>
                                                {request.items
                                                    .map((item) => item.name)
                                                    .join(", ")}
                                            </span>
                                        </div>
                                    </td>
                                    <td>
                                        <span
                                            className={getStatusClass(
                                                request.status,
                                            )}
                                        >
                                            {requestStatusLabels[
                                                request.status
                                            ]}
                                        </span>
                                    </td>
                                    <td>
                                        <span
                                            className={getPaymentClass(
                                                request.paymentStatus,
                                            )}
                                        >
                                            {paymentStatusLabels[
                                                request.paymentStatus
                                            ]}
                                        </span>
                                    </td>
                                    <td>
                                        <strong className="sales-amount">
                                            {formatCurrency(
                                                getRequestTotal(request),
                                            )}
                                        </strong>
                                    </td>
                                    <td>
                                        <button
                                            className="sales-row-action"
                                            aria-label={`View ${request.reference}`}
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                setSelectedRequest(request);
                                            }}
                                        >
                                            <ChevronRight size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredRequests.length === 0 && (
                        <div className="sales-empty-state">
                            <div className="sales-empty-icon">
                                <ShoppingBag size={24} />
                            </div>
                            <h3>No requests found</h3>
                            <p>
                                Try another search or change your status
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

                <div className="sales-table-footer">
                    <span>
                        Showing {filteredRequests.length} of {requests.length}{" "}
                        requests
                    </span>
                    <span>Demo data · Changes are stored in this session</span>
                </div>
            </div>

            {createOpen && (
                <div
                    className="sales-drawer-backdrop"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            closeCreate();
                        }
                    }}
                >
                    <aside className="sales-drawer">
                        <div className="sales-drawer-header">
                            <div>
                                <span className="sales-drawer-eyebrow">
                                    NEW SALE
                                </span>
                                <h2>Create request</h2>
                                <p>
                                    Capture what your customer wants to buy.
                                </p>
                            </div>
                            <button
                                className="sales-icon-button"
                                onClick={closeCreate}
                                aria-label="Close drawer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="sales-drawer-body">
                            <section className="sales-form-section">
                                <div className="sales-form-section-title">
                                    <span className="sales-section-number">
                                        01
                                    </span>
                                    <div>
                                        <h3>Customer details</h3>
                                        <p>Who are we creating this for?</p>
                                    </div>
                                </div>

                                <label className="sales-field">
                                    <span>Customer name *</span>
                                    <input
                                        value={customer}
                                        onChange={(event) =>
                                            setCustomer(event.target.value)
                                        }
                                        placeholder="e.g. Thandi Mokoena"
                                    />
                                </label>

                                <label className="sales-field">
                                    <span>WhatsApp number *</span>
                                    <input
                                        value={phone}
                                        onChange={(event) =>
                                            setPhone(event.target.value)
                                        }
                                        placeholder="+27 82 000 0000"
                                    />
                                </label>

                                <label className="sales-field">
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
                            </section>

                            <section className="sales-form-section">
                                <div className="sales-form-section-title">
                                    <span className="sales-section-number">
                                        02
                                    </span>
                                    <div>
                                        <h3>Products</h3>
                                        <p>Add the items in this request.</p>
                                    </div>
                                </div>

                                <div className="sales-product-picker">
                                    <label className="sales-field">
                                        <span>Product</span>
                                        <select
                                            value={selectedProduct}
                                            onChange={(event) =>
                                                setSelectedProduct(
                                                    event.target.value,
                                                )
                                            }
                                        >
                                            {products.map((product) => (
                                                <option
                                                    key={product.id}
                                                    value={product.id}
                                                >
                                                    {product.name} ·{" "}
                                                    {formatCurrency(
                                                        product.price,
                                                    )}
                                                </option>
                                            ))}
                                        </select>
                                    </label>

                                    <div className="sales-quantity-field">
                                        <label className="sales-field">
                                            <span>Qty</span>
                                            <input
                                                type="number"
                                                min="1"
                                                value={quantity}
                                                onChange={(event) =>
                                                    setQuantity(
                                                        Math.max(
                                                            1,
                                                            Number(
                                                                event.target
                                                                    .value,
                                                            ) || 1,
                                                        ),
                                                    )
                                                }
                                            />
                                        </label>
                                    </div>

                                    <button
                                        className="sales-add-item-button"
                                        onClick={addItem}
                                    >
                                        <Plus size={17} />
                                    </button>
                                </div>

                                {items.length > 0 ? (
                                    <div className="sales-form-items">
                                        {items.map((item) => (
                                            <div
                                                className="sales-form-item"
                                                key={item.id}
                                            >
                                                <div className="sales-form-item-icon">
                                                    <Package size={17} />
                                                </div>
                                                <div className="sales-form-item-info">
                                                    <strong>{item.name}</strong>
                                                    <span>
                                                        {item.quantity} ×{" "}
                                                        {formatCurrency(
                                                            item.price,
                                                        )}
                                                    </span>
                                                </div>
                                                <strong>
                                                    {formatCurrency(
                                                        item.quantity *
                                                            item.price,
                                                    )}
                                                </strong>
                                                <button
                                                    onClick={() =>
                                                        removeItem(item.id)
                                                    }
                                                    aria-label={`Remove ${item.name}`}
                                                >
                                                    <X size={15} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="sales-no-items">
                                        Your products will appear here.
                                    </div>
                                )}
                            </section>

                            <section className="sales-form-section">
                                <div className="sales-form-section-title">
                                    <span className="sales-section-number">
                                        03
                                    </span>
                                    <div>
                                        <h3>Delivery & notes</h3>
                                        <p>Finalise the request details.</p>
                                    </div>
                                </div>

                                <label className="sales-field">
                                    <span>Delivery fee (R)</span>
                                    <input
                                        type="number"
                                        min="0"
                                        value={deliveryFee}
                                        onChange={(event) =>
                                            setDeliveryFee(event.target.value)
                                        }
                                    />
                                </label>

                                <label className="sales-field">
                                    <span>Internal notes</span>
                                    <textarea
                                        rows={3}
                                        value={notes}
                                        onChange={(event) =>
                                            setNotes(event.target.value)
                                        }
                                        placeholder="Anything useful to remember about this request..."
                                    />
                                </label>
                            </section>

                            <div className="sales-create-summary">
                                <div>
                                    <span>Products subtotal</span>
                                    <strong>
                                        {formatCurrency(
                                            items.reduce(
                                                (total, item) =>
                                                    total +
                                                    item.price *
                                                        item.quantity,
                                                0,
                                            ),
                                        )}
                                    </strong>
                                </div>
                                <div>
                                    <span>Delivery</span>
                                    <strong>
                                        {formatCurrency(
                                            Math.max(
                                                0,
                                                Number(deliveryFee) || 0,
                                            ),
                                        )}
                                    </strong>
                                </div>
                                <div className="sales-create-total">
                                    <span>Request total</span>
                                    <strong>
                                        {formatCurrency(formTotal)}
                                    </strong>
                                </div>
                            </div>

                            {formError && (
                                <div className="sales-form-error">
                                    <XCircle size={16} />
                                    {formError}
                                </div>
                            )}
                        </div>

                        <div className="sales-drawer-footer">
                            <button
                                className="sales-secondary-button"
                                onClick={closeCreate}
                            >
                                Cancel
                            </button>
                            <button
                                className="sales-primary-button"
                                onClick={createRequest}
                            >
                                Create request
                                <ArrowRight size={17} />
                            </button>
                        </div>
                    </aside>
                </div>
            )}

            {selectedRequest && (
                <div
                    className="sales-drawer-backdrop"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setSelectedRequest(null);
                        }
                    }}
                >
                    <aside className="sales-drawer">
                        <div className="sales-drawer-header">
                            <div>
                                <span className="sales-drawer-eyebrow">
                                    {selectedRequest.reference}
                                </span>
                                <h2>Request details</h2>
                                <p>
                                    Created {selectedRequest.createdAt}
                                </p>
                            </div>
                            <button
                                className="sales-icon-button"
                                onClick={() => setSelectedRequest(null)}
                                aria-label="Close drawer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="sales-drawer-body">
                            <div className="sales-detail-statuses">
                                <span
                                    className={getStatusClass(
                                        selectedRequest.status,
                                    )}
                                >
                                    {requestStatusLabels[
                                        selectedRequest.status
                                    ]}
                                </span>
                                <span
                                    className={getPaymentClass(
                                        selectedRequest.paymentStatus,
                                    )}
                                >
                                    {paymentStatusLabels[
                                        selectedRequest.paymentStatus
                                    ]}
                                </span>
                            </div>

                            <section className="sales-detail-section">
                                <div className="sales-detail-section-heading">
                                    <h3>Customer</h3>
                                    <button
                                        className="sales-text-action"
                                        onClick={() => {
                                            setSelectedRequest(null);
                                        }}
                                    >
                                        <MessageCircle size={15} />
                                        Conversation
                                    </button>
                                </div>

                                <div className="sales-detail-customer">
                                    <div className="sales-customer-avatar sales-customer-avatar-large">
                                        {getInitials(
                                            selectedRequest.customer,
                                        )}
                                    </div>
                                    <div>
                                        <strong>
                                            {selectedRequest.customer}
                                        </strong>
                                        <span>{selectedRequest.phone}</span>
                                        {selectedRequest.email && (
                                            <span>
                                                {selectedRequest.email}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </section>

                            <section className="sales-detail-section">
                                <div className="sales-detail-section-heading">
                                    <h3>Request items</h3>
                                    <span>
                                        {selectedRequest.items.length}{" "}
                                        {selectedRequest.items.length === 1
                                            ? "item"
                                            : "items"}
                                    </span>
                                </div>

                                <div className="sales-detail-items">
                                    {selectedRequest.items.map((item) => (
                                        <div
                                            className="sales-detail-item"
                                            key={item.id}
                                        >
                                            <div className="sales-detail-item-icon">
                                                <Package size={18} />
                                            </div>
                                            <div className="sales-detail-item-info">
                                                <strong>{item.name}</strong>
                                                <span>
                                                    Qty {item.quantity} ×{" "}
                                                    {formatCurrency(item.price)}
                                                </span>
                                            </div>
                                            <strong>
                                                {formatCurrency(
                                                    item.quantity * item.price,
                                                )}
                                            </strong>
                                        </div>
                                    ))}
                                </div>

                                <div className="sales-detail-totals">
                                    <div>
                                        <span>Subtotal</span>
                                        <strong>
                                            {formatCurrency(
                                                selectedRequest.items.reduce(
                                                    (total, item) =>
                                                        total +
                                                        item.price *
                                                            item.quantity,
                                                    0,
                                                ),
                                            )}
                                        </strong>
                                    </div>
                                    <div>
                                        <span>Delivery</span>
                                        <strong>
                                            {formatCurrency(
                                                selectedRequest.deliveryFee,
                                            )}
                                        </strong>
                                    </div>
                                    <div className="sales-detail-grand-total">
                                        <span>Total</span>
                                        <strong>
                                            {formatCurrency(
                                                getRequestTotal(
                                                    selectedRequest,
                                                ),
                                            )}
                                        </strong>
                                    </div>
                                </div>
                            </section>

                            <section className="sales-detail-section">
                                <div className="sales-detail-section-heading">
                                    <h3>Payment</h3>
                                    <span
                                        className={getPaymentClass(
                                            selectedRequest.paymentStatus,
                                        )}
                                    >
                                        {paymentStatusLabels[
                                            selectedRequest.paymentStatus
                                        ]}
                                    </span>
                                </div>

                                <div className="sales-payment-reference">
                                    <span>Payment reference</span>
                                    <strong>
                                        {selectedRequest.paymentReference}
                                    </strong>
                                </div>

                                <div className="sales-payment-notice">
                                    <FileText size={18} />
                                    <p>
                                        Payment evidence must be checked
                                        against the actual bank transaction.
                                        An uploaded proof of payment alone
                                        does not confirm payment.
                                    </p>
                                </div>
                            </section>

                            {selectedRequest.notes && (
                                <section className="sales-detail-section">
                                    <div className="sales-detail-section-heading">
                                        <h3>Internal notes</h3>
                                    </div>
                                    <p className="sales-detail-notes">
                                        {selectedRequest.notes}
                                    </p>
                                </section>
                            )}

                            <section className="sales-detail-section">
                                <div className="sales-detail-section-heading">
                                    <h3>Activity</h3>
                                    <span>
                                        {selectedRequest.activity.length}{" "}
                                        events
                                    </span>
                                </div>

                                <div className="sales-activity-list">
                                    {selectedRequest.activity.map(
                                        (activity) => (
                                            <div
                                                className="sales-activity-item"
                                                key={activity.id}
                                            >
                                                <div
                                                    className={`sales-activity-icon sales-activity-${activity.type}`}
                                                >
                                                    {activity.type ===
                                                    "payment" ? (
                                                        <FileText size={15} />
                                                    ) : activity.type ===
                                                      "converted" ? (
                                                        <CheckCircle2
                                                            size={15}
                                                        />
                                                    ) : (
                                                        <Clock3 size={15} />
                                                    )}
                                                </div>
                                                <div>
                                                    <strong>
                                                        {activity.title}
                                                    </strong>
                                                    <p>
                                                        {activity.description}
                                                    </p>
                                                    <span>
                                                        {activity.date}
                                                    </span>
                                                </div>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </section>
                        </div>

                        <div className="sales-drawer-footer sales-detail-actions">
                            {selectedRequest.status === "NEW" && (
                                <button
                                    className="sales-primary-button"
                                    onClick={() =>
                                        markAwaitingPayment(selectedRequest)
                                    }
                                >
                                    Mark awaiting payment
                                    <ArrowRight size={17} />
                                </button>
                            )}

                            {selectedRequest.status ===
                                "AWAITING_PAYMENT" && (
                                <button
                                    className="sales-primary-button"
                                    onClick={() =>
                                        markEvidenceReceived(selectedRequest)
                                    }
                                >
                                    <FileText size={17} />
                                    Mark POP received
                                </button>
                            )}

                            {selectedRequest.status === "PAYMENT_REVIEW" && (
                                <>
                                    <button
                                        className="sales-secondary-button sales-reject-button"
                                        onClick={() =>
                                            rejectPayment(selectedRequest)
                                        }
                                    >
                                        <XCircle size={16} />
                                        Reject evidence
                                    </button>
                                    <button
                                        className="sales-primary-button"
                                        onClick={() =>
                                            verifyPayment(selectedRequest)
                                        }
                                    >
                                        <Check size={17} />
                                        Verify payment
                                    </button>
                                </>
                            )}

                            {selectedRequest.status === "PAYMENT_ISSUE" && (
                                <button
                                    className="sales-primary-button"
                                    onClick={() =>
                                        markEvidenceReceived(selectedRequest)
                                    }
                                >
                                    <FileText size={17} />
                                    Review new evidence
                                </button>
                            )}

                            {selectedRequest.status === "READY_FOR_ORDER" && (
                                <button
                                    className="sales-primary-button"
                                    onClick={() =>
                                        convertToOrder(selectedRequest)
                                    }
                                >
                                    <ShoppingBag size={17} />
                                    Convert to order
                                </button>
                            )}

                            {(selectedRequest.status === "CONVERTED" ||
                                selectedRequest.status === "CANCELLED") && (
                                <button
                                    className="sales-secondary-button sales-close-action"
                                    onClick={() => setSelectedRequest(null)}
                                >
                                    Close
                                </button>
                            )}

                            {selectedRequest.status !== "CONVERTED" &&
                                selectedRequest.status !== "CANCELLED" && (
                                    <button
                                        className="sales-icon-button sales-more-action"
                                        title="Cancel request"
                                        onClick={() =>
                                            cancelRequest(selectedRequest)
                                        }
                                    >
                                        <MoreHorizontal size={19} />
                                    </button>
                                )}
                        </div>
                    </aside>
                </div>
            )}
        </div>
    );
}