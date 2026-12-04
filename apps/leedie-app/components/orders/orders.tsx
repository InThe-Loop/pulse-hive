"use client";

import { useMemo, useState } from "react";
import {
    ArrowDownToLine,
    ArrowUpRight,
    CalendarDays,
    Check,
    CheckCircle2,
    Clock3,
    CreditCard,
    FileText,
    MapPin,
    Package,
    Phone,
    Truck,
    UserRound,
    X,
    XCircle,
} from "lucide-react";



import {
    Button,
    DataTable,
    MetricCard,
    SearchField,
    SideDrawer,
    StatusBadge,
} from "@/components/ui";

type OrderStatus =
    | "Processing"
    | "Ready to ship"
    | "In transit"
    | "Delivered"
    | "Cancelled";

type PaymentStatus = "Paid" | "Partially paid" | "Payment review";

type OrderItem = {
    name: string;
    variant: string;
    quantity: number;
    price: number;
};

type OrderHistoryEntry = {
    title: string;
    description: string;
    date: string;
};

type Order = {
    id: string;
    customer: string;
    initials: string;
    phone: string;
    email: string;
    date: string;
    items: OrderItem[];
    subtotal: number;
    delivery: number;
    total: number;
    paymentMethod: string;
    paymentStatus: PaymentStatus;
    status: OrderStatus;
    deliveryMethod: string;
    address: string;
    tracking: string;
    note: string;
    history: OrderHistoryEntry[];
};

const initialOrders: Order[] = [
    {
        id: "LD-1048",
        customer: "Thandi Mokoena",
        initials: "TM",
        phone: "+27 82 456 7812",
        email: "thandi.mokoena@email.com",
        date: "17 Nov 2026",
        items: [
            { name: "Radiance Night Cream", variant: "50ml", quantity: 2, price: 220 },
            { name: "Glow Collagen Capsules", variant: "60 capsules", quantity: 1, price: 180 },
        ],
        subtotal: 620,
        delivery: 80,
        total: 700,
        paymentMethod: "EFT",
        paymentStatus: "Paid",
        status: "Processing",
        deliveryMethod: "The Courier Guy · Locker",
        address: "Rosebank, Johannesburg, Gauteng",
        tracking: "",
        note: "Please send a WhatsApp message before dispatch.",
        history: [
            { title: "Order confirmed", description: "Converted from request REQ-2081", date: "17 Nov 2026 · 10:42" },
            { title: "Payment verified", description: "EFT payment manually verified", date: "17 Nov 2026 · 10:38" },
        ],
    },
    {
        id: "LD-1047",
        customer: "Sarah Nkosi",
        initials: "SN",
        phone: "+27 83 221 9045",
        email: "sarah.nkosi@email.com",
        date: "16 Nov 2026",
        items: [
            { name: "Vitamin C Brightening Serum", variant: "30ml", quantity: 1, price: 295 },
            { name: "Daily Moisturiser", variant: "50ml", quantity: 1, price: 195 },
        ],
        subtotal: 490,
        delivery: 80,
        total: 570,
        paymentMethod: "EFT",
        paymentStatus: "Paid",
        status: "Ready to ship",
        deliveryMethod: "The Courier Guy · Locker",
        address: "Centurion, Pretoria, Gauteng",
        tracking: "",
        note: "",
        history: [
            { title: "Ready to ship", description: "Order packed and awaiting collection", date: "17 Nov 2026 · 09:15" },
            { title: "Order confirmed", description: "Converted from request REQ-2076", date: "16 Nov 2026 · 15:30" },
            { title: "Payment verified", description: "EFT payment manually verified", date: "16 Nov 2026 · 15:24" },
        ],
    },
    {
        id: "LD-1046",
        customer: "Lerato Phiri",
        initials: "LP",
        phone: "+27 72 908 3314",
        email: "lerato.phiri@email.com",
        date: "16 Nov 2026",
        items: [
            { name: "Hydrating Face Cleanser", variant: "150ml", quantity: 2, price: 165 },
        ],
        subtotal: 330,
        delivery: 180,
        total: 510,
        paymentMethod: "EFT",
        paymentStatus: "Paid",
        status: "In transit",
        deliveryMethod: "The Courier Guy · Door",
        address: "Umhlanga, Durban, KwaZulu-Natal",
        tracking: "TCG-784512963",
        note: "Deliver to reception.",
        history: [
            { title: "In transit", description: "Parcel collected by courier", date: "17 Nov 2026 · 08:20" },
            { title: "Ready to ship", description: "Order packed", date: "16 Nov 2026 · 16:10" },
            { title: "Order confirmed", description: "Converted from request REQ-2071", date: "16 Nov 2026 · 11:05" },
        ],
    },
    {
        id: "LD-1045",
        customer: "Amanda Mthembu",
        initials: "AM",
        phone: "+27 76 550 1288",
        email: "amanda.m@email.com",
        date: "15 Nov 2026",
        items: [
            { name: "Glow Collagen Capsules", variant: "60 capsules", quantity: 2, price: 180 },
            { name: "Radiance Night Cream", variant: "50ml", quantity: 1, price: 220 },
        ],
        subtotal: 580,
        delivery: 80,
        total: 660,
        paymentMethod: "EFT",
        paymentStatus: "Paid",
        status: "Delivered",
        deliveryMethod: "The Courier Guy · Locker",
        address: "Sandton, Johannesburg, Gauteng",
        tracking: "TCG-784512410",
        note: "",
        history: [
            { title: "Delivered", description: "Parcel delivered successfully", date: "17 Nov 2026 · 11:32" },
            { title: "In transit", description: "Parcel collected by courier", date: "16 Nov 2026 · 08:40" },
            { title: "Order confirmed", description: "Converted from request REQ-2062", date: "15 Nov 2026 · 12:18" },
        ],
    },
    {
        id: "LD-1044",
        customer: "Naledi Dlamini",
        initials: "ND",
        phone: "+27 79 314 6672",
        email: "naledi.d@email.com",
        date: "14 Nov 2026",
        items: [
            { name: "Vitamin C Brightening Serum", variant: "30ml", quantity: 1, price: 295 },
        ],
        subtotal: 295,
        delivery: 80,
        total: 375,
        paymentMethod: "EFT",
        paymentStatus: "Paid",
        status: "Delivered",
        deliveryMethod: "The Courier Guy · Locker",
        address: "Midrand, Johannesburg, Gauteng",
        tracking: "TCG-784511982",
        note: "",
        history: [
            { title: "Delivered", description: "Parcel delivered successfully", date: "16 Nov 2026 · 14:02" },
            { title: "Order confirmed", description: "Converted from request REQ-2055", date: "14 Nov 2026 · 09:48" },
        ],
    },
    {
        id: "LD-1043",
        customer: "Palesa Molefe",
        initials: "PM",
        phone: "+27 81 660 2941",
        email: "palesa.m@email.com",
        date: "13 Nov 2026",
        items: [
            { name: "Daily Moisturiser", variant: "50ml", quantity: 1, price: 195 },
            { name: "Hydrating Face Cleanser", variant: "150ml", quantity: 1, price: 165 },
        ],
        subtotal: 360,
        delivery: 80,
        total: 440,
        paymentMethod: "EFT",
        paymentStatus: "Partially paid",
        status: "Cancelled",
        deliveryMethod: "The Courier Guy · Locker",
        address: "Boksburg, Ekurhuleni, Gauteng",
        tracking: "",
        note: "Customer cancelled before dispatch.",
        history: [
            { title: "Order cancelled", description: "Cancelled at customer's request", date: "14 Nov 2026 · 10:11" },
            { title: "Order confirmed", description: "Converted from request REQ-2048", date: "13 Nov 2026 · 16:45" },
        ],
    },
];

const filters = [
    "All orders",
    "Processing",
    "Ready to ship",
    "In transit",
    "Delivered",
    "Cancelled",
];

const allowedTransitions: Record<OrderStatus, OrderStatus[]> = {
    Processing: ["Ready to ship", "Cancelled"],
    "Ready to ship": ["In transit", "Cancelled"],
    "In transit": ["Delivered", "Cancelled"],
    Delivered: [],
    Cancelled: [],
};

const money = (value: number) =>
    new Intl.NumberFormat("en-ZA", {
        style: "currency",
        currency: "ZAR",
        maximumFractionDigits: 0,
    }).format(value);

const timestamp = () =>
    new Date().toLocaleString("en-ZA", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

export default function Orders() {
    const [orders, setOrders] = useState<Order[]>(initialOrders);
    const [activeFilter, setActiveFilter] = useState("All orders");
    const [search, setSearch] = useState("");
    const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
    const [trackingInput, setTrackingInput] = useState("");
    const [statusMessage, setStatusMessage] = useState("");

    const selectedOrder =
        orders.find((order) => order.id === selectedOrderId) ?? null;

    const visibleOrders = useMemo(() => {
        const query = search.trim().toLowerCase();

        return orders.filter((order) => {
            const matchesFilter =
                activeFilter === "All orders" || order.status === activeFilter;

            const matchesSearch =
                !query ||
                [
                    order.id,
                    order.customer,
                    order.phone,
                    order.email,
                    order.status,
                    order.paymentStatus,
                    order.tracking,
                ].some((value) => value.toLowerCase().includes(query));

            return matchesFilter && matchesSearch;
        });
    }, [orders, activeFilter, search]);

    const totalRevenue = orders
        .filter(
            (order) =>
                order.paymentStatus === "Paid" && order.status !== "Cancelled"
        )
        .reduce((sum, order) => sum + order.total, 0);

    const openOrder = (order: Order) => {
        setSelectedOrderId(order.id);
        setTrackingInput(order.tracking);
        setStatusMessage("");
    };

    const updateOrder = (
        orderId: string,
        updates: Partial<Order>,
        eventTitle: string,
        description: string
    ) => {
        setOrders((current) =>
            current.map((order) =>
                order.id === orderId
                    ? {
                          ...order,
                          ...updates,
                          history: [
                              {
                                  title: eventTitle,
                                  description,
                                  date: timestamp(),
                              },
                              ...order.history,
                          ],
                      }
                    : order
            )
        );

        setStatusMessage(`${eventTitle}.`);
    };

    const handleStatusChange = (
        order: Order,
        nextStatus: OrderStatus
    ) => {
        if (!allowedTransitions[order.status].includes(nextStatus)) {
            setStatusMessage(
                `This order cannot move from ${order.status} to ${nextStatus}.`
            );
            return;
        }

        updateOrder(
            order.id,
            { status: nextStatus },
            nextStatus,
            `Order status changed from ${order.status} to ${nextStatus}`
        );
    };

    const handleTrackingSave = (order: Order) => {
        const nextTracking = trackingInput.trim();

        if (!nextTracking) {
            setStatusMessage("Enter a tracking reference before saving.");
            return;
        }

        if (nextTracking === order.tracking) {
            setStatusMessage("The tracking reference has not changed.");
            return;
        }

        if (order.status === "Delivered" || order.status === "Cancelled") {
            setStatusMessage("Tracking cannot be changed for a completed order.");
            return;
        }

        updateOrder(
            order.id,
            { tracking: nextTracking },
            "Tracking reference updated",
            `Tracking reference set to ${nextTracking}`
        );
    };

    const handleDispatch = (order: Order) => {
        if (!allowedTransitions[order.status].includes("In transit")) {
            setStatusMessage("This order is not ready to be dispatched.");
            return;
        }

        const tracking = trackingInput.trim();

        if (!tracking) {
            setStatusMessage(
                "Add a tracking reference before dispatching this order."
            );
            return;
        }

        updateOrder(
            order.id,
            { status: "In transit", tracking },
            "Dispatched",
            `Handed to courier · ${tracking}`
        );
    };

    const exportOrders = () => {
        const rows = [
            ["Order", "Customer", "Date", "Total", "Payment", "Fulfilment"],
            ...visibleOrders.map((order) => [
                order.id,
                order.customer,
                order.date,
                order.total.toString(),
                order.paymentStatus,
                order.status,
            ]),
        ];

        const csv = rows
            .map((row) =>
                row
                    .map((value) => `"${value.replaceAll('"', '""')}"`)
                    .join(",")
            )
            .join("\n");

        const url = URL.createObjectURL(
            new Blob([csv], { type: "text/csv;charset=utf-8;" })
        );
        const link = document.createElement("a");

        link.href = url;
        link.download = "leedie-orders.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    const clearFilters = () => {
        setSearch("");
        setActiveFilter("All orders");
    };

    return (
        <div className="orders-page">
            <div className="orders-heading">
                <div>
                    <div className="orders-eyebrow">COMMERCE</div>
                    <h1>Orders</h1>
                    <p>
                        Keep confirmed orders moving, from preparation to
                        delivery.
                    </p>
                </div>

                <Button
                    variant="secondary"
                    size="small"
                    className="orders-export-button"
                    icon={<ArrowDownToLine size={16} />}
                    onClick={exportOrders}
                >
                    Export
                </Button>
            </div>

            <div className="orders-metrics">
                <MetricCard
                    label="Total orders"
                    value={orders.length}
                    supportingText="Across all statuses"
                    icon={<Package size={18} />}
                    variant="purple"
                />
                <MetricCard
                    label="Paid revenue"
                    value={money(totalRevenue)}
                    supportingText="Confirmed paid orders"
                    icon={<CreditCard size={18} />}
                    variant="green"
                />
                <MetricCard
                    label="To fulfil"
                    value={orders.filter((order) => ["Processing", "Ready to ship"].includes(order.status)).length}
                    supportingText="Need your attention"
                    icon={<Clock3 size={18} />}
                    variant="orange"
                />
                <MetricCard
                    label="In transit"
                    value={orders.filter((order) => order.status === "In transit").length}
                    supportingText="With the courier"
                    icon={<Truck size={18} />}
                    variant="blue"
                />
            </div>

            <div className="orders-workspace">
                {statusMessage && (
                    <div className="orders-feedback" role="status">
                        <CheckCircle2 size={15} />
                        <span>{statusMessage}</span>
                        <button
                            onClick={() => setStatusMessage("")}
                            aria-label="Dismiss message"
                            type="button"
                        >
                            <X size={14} />
                        </button>
                    </div>
                )}

                <DataTable
                    className="orders-table"
                    wrapperClassName="orders-table-wrap"
                    toolbarClassName="orders-toolbar"
                    toolbar={(
                        <>
                            <div className="orders-filter-list" aria-label="Filter orders">
                                {filters.map((filter) => (
                                    <button
                                        key={filter}
                                        className={activeFilter === filter ? "orders-filter active" : "orders-filter"}
                                        onClick={() => setActiveFilter(filter)}
                                        type="button"
                                        aria-pressed={activeFilter === filter}
                                    >
                                        {filter}
                                        {filter !== "All orders" && (
                                            <span>
                                                {orders.filter((order) => order.status === filter).length}
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                            <SearchField
                                value={search}
                                onChange={setSearch}
                                placeholder="Search orders or customers"
                                aria-label="Search orders or customers"
                                size="small"
                            />
                        </>
                    )}
                    footer={(
                        <span className="orders-page-counter">
                            Showing <strong>{visibleOrders.length}</strong> of <strong>{orders.length}</strong> orders
                        </span>
                    )}
                    empty={visibleOrders.length === 0}
                    emptyState={(
                        <div className="orders-empty">
                            <span><Package size={23} /></span>
                            <strong>No orders found</strong>
                            <p>Try another search or choose a different status filter.</p>
                            <Button variant="ghost" size="small" onClick={clearFilters}>Clear filters</Button>
                        </div>
                    )}
                >
                    <thead>
                        <tr>
                            <th>Order</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Payment</th>
                            <th>Fulfilment</th>
                            <th>Total</th>
                            <th><span className="sr-only">Open order</span></th>
                        </tr>
                    </thead>
                    <tbody>
                        {visibleOrders.map((order) => (
                            <tr
                                key={order.id}
                                onClick={() => openOrder(order)}
                                onKeyDown={(event) => {
                                    if (event.key === "Enter" || event.key === " ") {
                                        event.preventDefault();
                                        openOrder(order);
                                    }
                                }}
                                tabIndex={0}
                                aria-label={`View order ${order.id} for ${order.customer}`}
                                data-clickable="true"
                            >
                                <td data-label="Order">
                                    <strong className="orders-id">{order.id}</strong>
                                    <small>{order.items.reduce((sum, item) => sum + item.quantity, 0)} items</small>
                                </td>
                                <td data-label="Customer">
                                    <div className="orders-customer-cell">
                                        <span className="orders-customer-avatar">{order.initials}</span>
                                        <span>
                                            <strong>{order.customer}</strong>
                                            <small>{order.phone}</small>
                                        </span>
                                    </div>
                                </td>
                                <td className="orders-date-cell" data-label="Date">{order.date}</td>
                                <td data-label="Payment">
                                    <StatusBadge
                                        label={order.paymentStatus}
                                        variant="pill"
                                        tone={order.paymentStatus === "Paid" ? "success" : order.paymentStatus === "Partially paid" ? "warning" : "review"}
                                        className="orders-payment-badge"
                                    />
                                </td>
                                <td data-label="Fulfilment">
                                    <StatusBadge
                                        label={order.status}
                                        variant="dot"
                                        tone={order.status === "Delivered" ? "success" : order.status === "Cancelled" ? "danger" : order.status === "In transit" ? "active" : order.status === "Ready to ship" ? "new" : "pending"}
                                        className="orders-fulfilment-badge"
                                    />
                                </td>
                                <td className="orders-total-cell" data-label="Total">{money(order.total)}</td>
                                <td className="orders-open-cell">
                                    <button
                                        className="orders-row-open"
                                        aria-label={`View ${order.id}`}
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            openOrder(order);
                                        }}
                                        type="button"
                                    >
                                        <ArrowUpRight size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </DataTable>
            </div>

            {selectedOrder && (
                <SideDrawer
                    open={Boolean(selectedOrder)}
                    onClose={() => setSelectedOrderId(null)}
                    eyebrow="ORDER DETAILS"
                    title={selectedOrder.id}
                    description={(
                        <StatusBadge
                            label={selectedOrder.status}
                            variant="dot"
                            tone={selectedOrder.status === "Delivered" ? "success" : selectedOrder.status === "Cancelled" ? "danger" : selectedOrder.status === "In transit" ? "active" : selectedOrder.status === "Ready to ship" ? "new" : "pending"}
                        />
                    )}
                    width="500px"
                    className="orders-side-drawer"
                    footer={(
                        <>
                            {selectedOrder.status === "Processing" && (
                                <Button
                                    variant="primary"
                                    className="orders-primary-action"
                                    icon={<Package size={16} />}
                                    onClick={() => handleStatusChange(selectedOrder, "Ready to ship")}
                                >
                                    Mark ready to ship
                                </Button>
                            )}
                            {selectedOrder.status === "Ready to ship" && (
                                <Button
                                    variant="primary"
                                    className="orders-primary-action"
                                    icon={<Truck size={16} />}
                                    onClick={() => handleDispatch(selectedOrder)}
                                >
                                    Dispatch order
                                </Button>
                            )}
                            {selectedOrder.status === "In transit" && (
                                <Button
                                    variant="primary"
                                    className="orders-primary-action"
                                    icon={<Check size={16} />}
                                    onClick={() => handleStatusChange(selectedOrder, "Delivered")}
                                >
                                    Mark as delivered
                                </Button>
                            )}
                            {(selectedOrder.status === "Delivered" || selectedOrder.status === "Cancelled") && (
                                <div className="orders-complete-state">
                                    {selectedOrder.status === "Delivered" ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
                                    This order is {selectedOrder.status.toLowerCase()}.
                                </div>
                            )}
                            {allowedTransitions[selectedOrder.status].includes("Cancelled") && (
                                <Button
                                    variant="danger"
                                    className="orders-cancel-action"
                                    onClick={() => handleStatusChange(selectedOrder, "Cancelled")}
                                >
                                    Cancel order
                                </Button>
                            )}
                        </>
                    )}
                >
                    <section className="orders-detail-section">
                                <div className="orders-section-heading">
                                    <h3>Customer</h3>
                                </div>

                                <div className="orders-customer-detail">
                                    <span className="orders-customer-avatar large">
                                        {selectedOrder.initials}
                                    </span>
                                    <div>
                                        <strong>{selectedOrder.customer}</strong>
                                        <span>
                                            <Phone size={13} />
                                            {selectedOrder.phone}
                                        </span>
                                        <span>
                                            <UserRound size={13} />
                                            {selectedOrder.email}
                                        </span>
                                    </div>
                                </div>
                            </section>

                            <section className="orders-detail-section">
                                <div className="orders-section-heading">
                                    <h3>Items</h3>
                                    <span>
                                        {selectedOrder.items.reduce(
                                            (sum, item) => sum + item.quantity,
                                            0
                                        )}{" "}
                                        items
                                    </span>
                                </div>

                                <div className="orders-line-items">
                                    {selectedOrder.items.map((item) => (
                                        <div
                                            className="orders-line-item"
                                            key={`${item.name}-${item.variant}`}
                                        >
                                            <span className="orders-product-icon">
                                                <Package size={17} />
                                            </span>
                                            <span className="orders-line-copy">
                                                <strong>{item.name}</strong>
                                                <small>
                                                    {item.variant} · Qty{" "}
                                                    {item.quantity}
                                                </small>
                                            </span>
                                            <strong>
                                                {money(
                                                    item.price * item.quantity
                                                )}
                                            </strong>
                                        </div>
                                    ))}
                                </div>

                                <div className="orders-totals">
                                    <div>
                                        <span>Subtotal</span>
                                        <strong>
                                            {money(selectedOrder.subtotal)}
                                        </strong>
                                    </div>
                                    <div>
                                        <span>Delivery</span>
                                        <strong>
                                            {money(selectedOrder.delivery)}
                                        </strong>
                                    </div>
                                    <div className="orders-grand-total">
                                        <span>Total</span>
                                        <strong>
                                            {money(selectedOrder.total)}
                                        </strong>
                                    </div>
                                </div>
                            </section>

                            <section className="orders-detail-section">
                                <div className="orders-section-heading">
                                    <h3>Payment</h3>
                                    <StatusBadge
                                        label={selectedOrder.paymentStatus}
                                        variant="pill"
                                        tone={selectedOrder.paymentStatus === "Paid" ? "success" : selectedOrder.paymentStatus === "Partially paid" ? "warning" : "review"}
                                    />
                                </div>

                                <div className="orders-info-row">
                                    <span>
                                        <CreditCard size={15} />
                                        Method
                                    </span>
                                    <strong>
                                        {selectedOrder.paymentMethod}
                                    </strong>
                                </div>

                                <div className="orders-info-row">
                                    <span>
                                        <CalendarDays size={15} />
                                        Order date
                                    </span>
                                    <strong>{selectedOrder.date}</strong>
                                </div>

                                <p className="orders-manual-note">
                                    <CheckCircle2 size={14} />
                                    Payment status is informational here.
                                    Verification is managed in Sales &amp;
                                    payment review.
                                </p>
                            </section>

                            <section className="orders-detail-section">
                                <div className="orders-section-heading">
                                    <h3>Delivery</h3>
                                    <Truck size={16} />
                                </div>

                                <div className="orders-info-row">
                                    <span>
                                        <Truck size={15} />
                                        Service
                                    </span>
                                    <strong>
                                        {selectedOrder.deliveryMethod}
                                    </strong>
                                </div>

                                <div className="orders-info-row orders-address-row">
                                    <span>
                                        <MapPin size={15} />
                                        Address
                                    </span>
                                    <strong>{selectedOrder.address}</strong>
                                </div>

                                <label
                                    className="orders-field-label"
                                    htmlFor="orders-tracking"
                                >
                                    Tracking reference
                                </label>

                                <input
                                    id="orders-tracking"
                                    className="orders-tracking-input"
                                    value={trackingInput}
                                    onChange={(event) =>
                                        setTrackingInput(event.target.value)
                                    }
                                    placeholder="Enter courier tracking reference"
                                    disabled={
                                        selectedOrder.status === "Delivered" ||
                                        selectedOrder.status === "Cancelled"
                                    }
                                />

                                {selectedOrder.tracking && (
                                    <span className="orders-existing-tracking">
                                        Saved reference: {selectedOrder.tracking}
                                    </span>
                                )}

                                {selectedOrder.status !== "Delivered" &&
                                    selectedOrder.status !== "Cancelled" &&
                                    trackingInput.trim() !==
                                        selectedOrder.tracking && (
                                        <Button
                                            variant="secondary"
                                            size="small"
                                            className="orders-save-tracking"
                                            icon={<Check size={14} />}
                                            onClick={() => handleTrackingSave(selectedOrder)}
                                            disabled={!trackingInput.trim()}
                                        >
                                            Save tracking reference
                                        </Button>
                                    )}
                            </section>

                            {selectedOrder.note && (
                                <section className="orders-detail-section">
                                    <div className="orders-section-heading">
                                        <h3>Order note</h3>
                                        <FileText size={16} />
                                    </div>
                                    <p className="orders-order-note">
                                        {selectedOrder.note}
                                    </p>
                                </section>
                            )}

                            <section className="orders-detail-section">
                                <div className="orders-section-heading">
                                    <h3>Order activity</h3>
                                    <Clock3 size={16} />
                                </div>

                                <div className="orders-timeline">
                                    {selectedOrder.history.map(
                                        (entry, index) => (
                                            <div
                                                className="orders-timeline-item"
                                                key={`${entry.title}-${entry.date}-${index}`}
                                            >
                                                <span
                                                    className={
                                                        index === 0
                                                            ? "orders-timeline-dot current"
                                                            : "orders-timeline-dot"
                                                    }
                                                />
                                                <div>
                                                    <strong>{entry.title}</strong>
                                                    <p>{entry.description}</p>
                                                    <small>{entry.date}</small>
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>
                            </section>
                </SideDrawer>
            )}
        </div>
    );
}