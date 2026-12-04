"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
    ArrowDownUp,
    ArrowRight,
    ArrowUpRight,
    Download,
    CalendarClock,
    Check,
    CircleCheck,
    Flag,
    CheckCircle2,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Clock3,
    FileText,
    MessageCircle,
    Package,
    Plus,
    ShoppingBag,
    SlidersHorizontal,
    X,
    XCircle,
} from "lucide-react";



import {
    Avatar,
    Button,
    DataTable,
    EmptyState,
    FormField,
    IconButton,
    MetricCard,
    SearchField,
    SelectField,
    SideDrawer,
    StatusBadge,
} from "@/components/ui";

type FollowUpDateTimePickerProps = {
    value: string;
    onChange: (value: string) => void;
};

function FollowUpDateTimePicker({ value, onChange }: FollowUpDateTimePickerProps) {
    const [open, setOpen] = useState(false);
    const selectedDate = value ? new Date(value) : new Date();
    const [visibleMonth, setVisibleMonth] = useState(
        new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1),
    );
    const pickerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const handlePointerDown = (event: MouseEvent) => {
            if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const timeValue = value ? value.slice(11, 16) : "09:00";
    const dateValue = value ? value.slice(0, 10) : "";
    const monthLabel = visibleMonth.toLocaleDateString("en-ZA", {
        month: "long",
        year: "numeric",
    });
    const formattedValue = value
        ? selectedDate.toLocaleString("en-ZA", {
            day: "numeric", month: "short", year: "numeric",
            hour: "2-digit", minute: "2-digit", hour12: false,
        })
        : "Choose date and time";

    const updateDate = (day: number) => {
        const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        onChange(`${date}T${timeValue}`);
    };

    const updateTime = (nextTime: string) => {
        const date = dateValue || `${year}-${String(month + 1).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`;
        onChange(`${date}T${nextTime}`);
    };

    return (
        <div className="sales-datetime-picker" ref={pickerRef}>
            <button
                type="button"
                className={`sales-datetime-trigger ${open ? "sales-datetime-trigger-open" : ""}`}
                onClick={() => setOpen((current) => !current)}
                aria-expanded={open}
                aria-haspopup="dialog"
            >
                <CalendarClock size={16} />
                <span>{formattedValue}</span>
                <ChevronDown size={15} />
            </button>
            {open && (
                <div className="sales-calendar-popover" role="dialog" aria-label="Choose follow-up date and time">
                    <div className="sales-calendar-header">
                        <button type="button" aria-label="Previous month" onClick={() => setVisibleMonth(new Date(year, month - 1, 1))}>
                            <ChevronLeft size={16} />
                        </button>
                        <strong>{monthLabel}</strong>
                        <button type="button" aria-label="Next month" onClick={() => setVisibleMonth(new Date(year, month + 1, 1))}>
                            <ChevronRight size={16} />
                        </button>
                    </div>
                    <div className="sales-calendar-grid sales-calendar-weekdays">
                        { ["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span key={`${day}-${index}`}>{day}</span>) }
                    </div>
                    <div className="sales-calendar-grid">
                        {Array.from({ length: firstWeekday }, (_, index) => <span key={`empty-${index}`} />)}
                        {Array.from({ length: daysInMonth }, (_, index) => {
                            const day = index + 1;
                            const dayValue = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                            return (
                                <button
                                    type="button"
                                    key={dayValue}
                                    className={dayValue === dateValue ? "sales-calendar-day sales-calendar-day-selected" : "sales-calendar-day"}
                                    onClick={() => updateDate(day)}
                                    aria-pressed={dayValue === dateValue}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>
                    <div className="sales-calendar-time">
                        <label htmlFor="sales-followup-time">Time</label>
                        <input id="sales-followup-time" type="time" value={timeValue} onChange={(event) => updateTime(event.target.value)} />
                    </div>
                    <div className="sales-calendar-footer">
                        <button type="button" onClick={() => { onChange(""); setOpen(false); }}>Clear</button>
                        <button type="button" onClick={() => setOpen(false)}>Done</button>
                    </div>
                </div>
            )}
        </div>
    );
}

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
    followUpAt?: string;
    followUpPriority?: FollowUpPriority;
    followUpNote?: string;
    followUpCompletedAt?: string;
    activity: Activity[];
};

type FollowUpPriority = "LOW" | "NORMAL" | "HIGH";
type FollowUpFilter = "OPEN" | "OVERDUE" | "TODAY" | "UPCOMING" | "COMPLETED";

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

function getDateTimeOffset(dayOffset: number, hour: number, minute: number) {
    const date = new Date();
    date.setDate(date.getDate() + dayOffset);
    date.setHours(hour, minute, 0, 0);
    return date.toISOString();
}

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
        followUpAt: getDateTimeOffset(0, 20, 30),
        followUpPriority: "HIGH",
        followUpNote: "Verify the submitted payment against the bank transaction.",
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
        followUpAt: getDateTimeOffset(-2, 16, 0),
        followUpPriority: "HIGH",
        followUpNote: "Check whether the customer has completed the EFT.",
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
        followUpAt: getDateTimeOffset(0, 17, 0),
        followUpPriority: "NORMAL",
        followUpNote: "Convert the verified request into an order.",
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
        followUpAt: getDateTimeOffset(1, 10, 0),
        followUpPriority: "NORMAL",
        followUpNote: "Check in with the customer and confirm product selection.",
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
        followUpAt: getDateTimeOffset(-1, 14, 0),
        followUpPriority: "HIGH",
        followUpNote: "Explain why the proof was rejected and request valid evidence.",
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
        followUpAt: getDateTimeOffset(-10, 12, 30),
        followUpPriority: "LOW",
        followUpNote: "Order has been created successfully.",
        followUpCompletedAt: getDateTimeOffset(-10, 12, 10),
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
    { label: "Cancelled", value: "CANCELLED" },
];

type DateRangeFilter = "ALL" | "LAST_7_DAYS" | "LAST_30_DAYS" | "THIS_MONTH";
type SortOption = "NEWEST" | "OLDEST" | "HIGHEST_VALUE" | "LOWEST_VALUE" | "CUSTOMER_AZ";

const sortOptions: { label: string; value: SortOption }[] = [
    { label: "Latest first", value: "NEWEST" },
    { label: "Oldest first", value: "OLDEST" },
    { label: "Highest value", value: "HIGHEST_VALUE" },
    { label: "Lowest value", value: "LOWEST_VALUE" },
    { label: "Customer A–Z", value: "CUSTOMER_AZ" },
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

function getStatusTone(status: RequestStatus) {
    switch (status) {
        case "NEW":
        case "CANCELLED":
            return "neutral";
        case "AWAITING_PAYMENT":
            return "pending";
        case "PAYMENT_REVIEW":
        case "CONVERTED":
            return "review";
        case "PAYMENT_ISSUE":
            return "danger";
        case "READY_FOR_ORDER":
            return "success";
        default:
            return "neutral";
    }
}

function getPaymentTone(status: PaymentStatus) {
    switch (status) {
        case "NOT_SUBMITTED":
            return "neutral";
        case "SUBMITTED":
        case "UNDER_REVIEW":
        case "REFUNDED":
            return "review";
        case "VERIFIED":
            return "success";
        case "REJECTED":
            return "danger";
        case "PARTIALLY_PAID":
            return "pending";
        default:
            return "neutral";
    }
}

function getInitials(name: string) {
    return name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

function getRequestTimestamp(value: string) {
    const match = value.match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/);

    if (!match) {
        return 0;
    }

    const months = [
        "jan", "feb", "mar", "apr", "may", "jun",
        "jul", "aug", "sep", "oct", "nov", "dec",
    ];
    const month = months.indexOf(match[2].toLowerCase());

    if (month < 0) {
        return 0;
    }

    return new Date(Number(match[3]), month, Number(match[1])).getTime();
}

function toLocalDateTimeValue(value: string | Date) {
    const date = value instanceof Date ? value : new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "";
    }

    const offset = date.getTimezoneOffset();
    return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 16);
}

function getFollowUpTiming(value?: string) {
    if (!value) {
        return "Unscheduled";
    }

    const due = new Date(value);
    if (Number.isNaN(due.getTime())) {
        return "Unscheduled";
    }

    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const startOfDue = new Date(due.getFullYear(), due.getMonth(), due.getDate());
    const dayDifference = Math.round((startOfDue.getTime() - startOfToday.getTime()) / 86_400_000);

    if (due.getTime() < Date.now()) {
        if (dayDifference === 0) return "Overdue · earlier today";
        return `Overdue · ${Math.abs(dayDifference)} ${Math.abs(dayDifference) === 1 ? "day" : "days"}`;
    }

    if (dayDifference === 0) {
        return `Today · ${due.toLocaleTimeString("en-ZA", { hour: "2-digit", minute: "2-digit" })}`;
    }

    if (dayDifference === 1) {
        return `Tomorrow · ${due.toLocaleTimeString("en-ZA", { hour: "2-digit", minute: "2-digit" })}`;
    }

    return due.toLocaleDateString("en-ZA", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
    });
}

function getFollowUpPriorityLabel(priority?: FollowUpPriority) {
    if (priority === "HIGH") return "High priority";
    if (priority === "LOW") return "Low priority";
    return "Normal priority";
}

export default function Sales() {
    const [requests, setRequests] = useState<SalesRequest[]>(initialRequests);
    const [activeFilter, setActiveFilter] = useState("ALL");
    const [paymentFilter, setPaymentFilter] = useState<PaymentStatus | "ALL">("ALL");
    const [dateRangeFilter, setDateRangeFilter] = useState<DateRangeFilter>("ALL");
    const [minAmount, setMinAmount] = useState("");
    const [maxAmount, setMaxAmount] = useState("");
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [sortBy, setSortBy] = useState<SortOption>("NEWEST");
    const [sortOpen, setSortOpen] = useState(false);
    const sortControlRef = useRef<HTMLDivElement | null>(null);
    const [search, setSearch] = useState("");
    const [createOpen, setCreateOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] =
        useState<SalesRequest | null>(null);
    const [followUpFilter, setFollowUpFilter] = useState<FollowUpFilter>("OPEN");
    const [followUpAtDraft, setFollowUpAtDraft] = useState("");
    const [followUpPriorityDraft, setFollowUpPriorityDraft] = useState<FollowUpPriority>("NORMAL");
    const [followUpNoteDraft, setFollowUpNoteDraft] = useState("");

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
        const minimum = minAmount.trim() ? Number(minAmount) : null;
        const maximum = maxAmount.trim() ? Number(maxAmount) : null;

        let dateThreshold: number | null = null;

        if (dateRangeFilter !== "ALL") {
            const start = new Date();
            start.setHours(0, 0, 0, 0);

            if (dateRangeFilter === "LAST_7_DAYS") {
                start.setDate(start.getDate() - 6);
            } else if (dateRangeFilter === "LAST_30_DAYS") {
                start.setDate(start.getDate() - 29);
            } else if (dateRangeFilter === "THIS_MONTH") {
                start.setDate(1);
            }

            dateThreshold = start.getTime();
        }

        const result = requests.filter((request) => {
            const matchesStatus =
                activeFilter === "ALL" || request.status === activeFilter;
            const matchesPayment =
                paymentFilter === "ALL" || request.paymentStatus === paymentFilter;
            const matchesSearch =
                !query ||
                request.reference.toLowerCase().includes(query) ||
                request.customer.toLowerCase().includes(query) ||
                request.phone.toLowerCase().includes(query) ||
                request.email.toLowerCase().includes(query) ||
                request.paymentReference.toLowerCase().includes(query) ||
                request.notes.toLowerCase().includes(query) ||
                request.items.some((item) =>
                    item.name.toLowerCase().includes(query),
                );

            const total = getRequestTotal(request);
            const matchesMinimum = minimum === null || !Number.isFinite(minimum) || total >= minimum;
            const matchesMaximum = maximum === null || !Number.isFinite(maximum) || total <= maximum;
            const requestTimestamp = getRequestTimestamp(request.createdAt);
            const matchesDate = dateThreshold === null || requestTimestamp >= dateThreshold;

            return (
                matchesStatus &&
                matchesPayment &&
                matchesSearch &&
                matchesMinimum &&
                matchesMaximum &&
                matchesDate
            );
        });

        return result.sort((left, right) => {
            const leftDate = getRequestTimestamp(left.createdAt);
            const rightDate = getRequestTimestamp(right.createdAt);

            switch (sortBy) {
                case "OLDEST":
                    return leftDate - rightDate;
                case "HIGHEST_VALUE":
                    return getRequestTotal(right) - getRequestTotal(left);
                case "LOWEST_VALUE":
                    return getRequestTotal(left) - getRequestTotal(right);
                case "CUSTOMER_AZ":
                    return left.customer.localeCompare(right.customer);
                case "NEWEST":
                default:
                    return rightDate - leftDate;
            }
        });
    }, [
        requests,
        activeFilter,
        paymentFilter,
        dateRangeFilter,
        minAmount,
        maxAmount,
        search,
        sortBy,
    ]);

    const activeAdvancedFilterCount = [
        paymentFilter !== "ALL",
        dateRangeFilter !== "ALL",
        minAmount.trim() !== "",
        maxAmount.trim() !== "",
    ].filter(Boolean).length;

    const clearAllFilters = () => {
        setActiveFilter("ALL");
        setPaymentFilter("ALL");
        setDateRangeFilter("ALL");
        setMinAmount("");
        setMaxAmount("");
        setSearch("");
    };

    useEffect(() => {
        if (!sortOpen) {
            return;
        }

        const handlePointerDown = (event: PointerEvent) => {
            if (!(event.target instanceof Node)) {
                return;
            }

            if (!sortControlRef.current?.contains(event.target)) {
                setSortOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setSortOpen(false);
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [sortOpen]);

    useEffect(() => {
        if (!selectedRequest) {
            setFollowUpAtDraft("");
            setFollowUpPriorityDraft("NORMAL");
            setFollowUpNoteDraft("");
            return;
        }

        setFollowUpAtDraft(
            selectedRequest.followUpAt
                ? toLocalDateTimeValue(selectedRequest.followUpAt)
                : "",
        );
        setFollowUpPriorityDraft(selectedRequest.followUpPriority ?? "NORMAL");
        setFollowUpNoteDraft(selectedRequest.followUpNote ?? "");
    }, [
        selectedRequest?.id,
        selectedRequest?.followUpAt,
        selectedRequest?.followUpPriority,
        selectedRequest?.followUpNote,
    ]);

    const followUpRequests = useMemo(() => {
        const today = new Date();
        const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
        const startOfTomorrow = startOfToday + 86_400_000;

        return requests
            .filter((request) => request.followUpAt)
            .filter((request) => {
                if (followUpFilter === "COMPLETED") {
                    return Boolean(request.followUpCompletedAt);
                }

                if (request.followUpCompletedAt || request.status === "CANCELLED" || request.status === "CONVERTED") {
                    return false;
                }

                const due = new Date(request.followUpAt as string).getTime();
                if (followUpFilter === "OVERDUE") return due < Date.now();
                if (followUpFilter === "TODAY") return due >= Date.now() && due < startOfTomorrow;
                if (followUpFilter === "UPCOMING") return due >= startOfTomorrow;
                return true;
            })
            .sort((left, right) => {
                if (followUpFilter === "COMPLETED") {
                    return new Date(right.followUpCompletedAt ?? 0).getTime() - new Date(left.followUpCompletedAt ?? 0).getTime();
                }

                const priorityRank: Record<FollowUpPriority, number> = {
                    HIGH: 0,
                    NORMAL: 1,
                    LOW: 2,
                };
                const leftDue = new Date(left.followUpAt ?? 0).getTime();
                const rightDue = new Date(right.followUpAt ?? 0).getTime();
                const leftOverdue = leftDue < Date.now();
                const rightOverdue = rightDue < Date.now();

                if (leftOverdue !== rightOverdue) return leftOverdue ? -1 : 1;
                const priorityDifference = priorityRank[left.followUpPriority ?? "NORMAL"] - priorityRank[right.followUpPriority ?? "NORMAL"];
                return priorityDifference || leftDue - rightDue;
            });
    }, [requests, followUpFilter]);

    const activeFollowUps = requests.filter((request) =>
        request.followUpAt &&
        !request.followUpCompletedAt &&
        request.status !== "CANCELLED" &&
        request.status !== "CONVERTED",
    );
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const tomorrowStart = new Date(todayStart.getTime() + 86_400_000);
    const overdueFollowUps = activeFollowUps.filter((request) => new Date(request.followUpAt as string).getTime() < Date.now()).length;
    const todayFollowUps = activeFollowUps.filter((request) => {
        const due = new Date(request.followUpAt as string).getTime();
        return due >= Date.now() && due < tomorrowStart.getTime();
    }).length;
    const upcomingFollowUps = activeFollowUps.filter((request) => new Date(request.followUpAt as string).getTime() >= tomorrowStart.getTime()).length;
    const completedFollowUps = requests.filter((request) => Boolean(request.followUpCompletedAt)).length;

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

    const exportRequests = () => {
        const escapeCsvCell = (value: string | number) => {
            const raw = String(value ?? "");
            const safe = /^[\s]*[=+\-@]/.test(raw) ? `'${raw}` : raw;
            return `"${safe.replace(/"/g, '""')}"`;
        };

        const headers = [
            "Request reference",
            "Customer",
            "Phone",
            "Email",
            "Created",
            "Request status",
            "Payment status",
            "Payment reference",
            "Items",
            "Subtotal",
            "Delivery fee",
            "Total",
            "Internal notes",
            "Next follow-up",
            "Follow-up priority",
            "Follow-up status",
        ];

        const rows = filteredRequests.map((request) => [
            request.reference,
            request.customer,
            request.phone,
            request.email,
            request.createdAt,
            requestStatusLabels[request.status],
            paymentStatusLabels[request.paymentStatus],
            request.paymentReference,
            request.items.map((item) => `${item.name} x${item.quantity}`).join("; "),
            request.items.reduce((total, item) => total + item.price * item.quantity, 0),
            request.deliveryFee,
            getRequestTotal(request),
            request.notes,
            request.followUpAt ?? "",
            getFollowUpPriorityLabel(request.followUpPriority),
            request.followUpCompletedAt ? "Completed" : request.followUpAt ? "Open" : "Unscheduled",
        ]);

        const csv = [headers, ...rows]
            .map((row) => row.map(escapeCsvCell).join(","))
            .join("\r\n");
        const blob = new Blob([`\uFEFF${csv}`], {
            type: "text/csv;charset=utf-8;",
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `leedie-sales-requests-${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 0);
    };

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

    useEffect(() => {
        const handleCloseActiveDrawer = (event: Event) => {
            if (selectedRequest) {
                setSelectedRequest(null);
                event.preventDefault();
                return;
            }

            if (createOpen) {
                closeCreate();
                event.preventDefault();
            }
        };

        window.addEventListener(
            "leedie:close-active-drawer",
            handleCloseActiveDrawer,
        );

        return () => {
            window.removeEventListener(
                "leedie:close-active-drawer",
                handleCloseActiveDrawer,
            );
        };
    }, [createOpen, selectedRequest]);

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
            followUpAt: new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString(),
            followUpPriority: "NORMAL",
            followUpNote: "Check in with the customer about this request.",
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

    const saveFollowUp = (request: SalesRequest) => {
        if (!followUpAtDraft) {
            updateRequest(request.id, (current) => ({
                ...current,
                followUpAt: undefined,
                followUpPriority: followUpPriorityDraft,
                followUpNote: followUpNoteDraft.trim(),
                followUpCompletedAt: undefined,
                activity: [
                    addActivity(current, "Follow-up removed", "The scheduled follow-up was cleared.", "status"),
                    ...current.activity,
                ],
            }));
            return;
        }

        const dueDate = new Date(followUpAtDraft);
        if (Number.isNaN(dueDate.getTime())) return;

        updateRequest(request.id, (current) => ({
            ...current,
            followUpAt: dueDate.toISOString(),
            followUpPriority: followUpPriorityDraft,
            followUpNote: followUpNoteDraft.trim(),
            followUpCompletedAt: undefined,
            activity: [
                addActivity(current, "Follow-up scheduled", `Next follow-up set for ${dueDate.toLocaleString("en-ZA", { dateStyle: "medium", timeStyle: "short" })}.`, "status"),
                ...current.activity,
            ],
        }));
    };

    const completeFollowUp = (request: SalesRequest) => {
        updateRequest(request.id, (current) => ({
            ...current,
            followUpCompletedAt: new Date().toISOString(),
            activity: [
                addActivity(current, "Follow-up completed", "The scheduled customer follow-up was marked as complete.", "status"),
                ...current.activity,
            ],
        }));
    };

    const reopenFollowUp = (request: SalesRequest) => {
        updateRequest(request.id, (current) => ({
            ...current,
            followUpCompletedAt: undefined,
            activity: [
                addActivity(current, "Follow-up reopened", "The customer follow-up was reopened.", "status"),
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

                <Button
                    variant="primary"
                    icon={<Plus size={18} />}
                    onClick={() => setCreateOpen(true)}
                >
                    Create request
                </Button>
            </div>

            <div className="sales-metrics">
                <MetricCard
                    label="Total request value"
                    value={formatCurrency(totalValue)}
                    supportingText={
                        <>
                            <ArrowUpRight size={14} />
                            Across {requests.length} requests
                        </>
                    }
                    icon={<ShoppingBag size={18} />}
                    variant="purple"
                />

                <MetricCard
                    label="Awaiting payment"
                    value={awaitingPayment}
                    supportingText="Requests waiting for payment"
                    icon={<Clock3 size={18} />}
                    variant="orange"
                />

                <MetricCard
                    label="Payment review"
                    value={paymentReviews}
                    supportingText="Evidence requiring your attention"
                    icon={<FileText size={18} />}
                    variant="blue"
                />

                <MetricCard
                    label="Ready for order"
                    value={readyToConvert}
                    supportingText="Verified and ready to convert"
                    icon={<CheckCircle2 size={18} />}
                    variant="green"
                />
            </div>

            <section className="sales-followup-section" aria-labelledby="sales-followup-title">
                <div className="sales-followup-heading">
                    <div>
                        <div className="sales-followup-eyebrow">CUSTOMER RELATIONSHIPS</div>
                        <h2 id="sales-followup-title">Follow-up centre</h2>
                        <p>Know who needs attention next and keep every sale moving.</p>
                    </div>
                    <div className="sales-followup-summary">
                        <div className="sales-followup-summary-item sales-followup-summary-overdue">
                            <span>{overdueFollowUps}</span>
                            <small>Overdue</small>
                        </div>
                        <div className="sales-followup-summary-item">
                            <span>{todayFollowUps}</span>
                            <small>Due today</small>
                        </div>
                        <div className="sales-followup-summary-item">
                            <span>{upcomingFollowUps}</span>
                            <small>Upcoming</small>
                        </div>
                    </div>
                </div>

                <div className="sales-followup-toolbar">
                    <div className="sales-followup-tabs" role="tablist" aria-label="Follow-up filters">
                        {([
                            ["OPEN", "All open", activeFollowUps.length],
                            ["OVERDUE", "Overdue", overdueFollowUps],
                            ["TODAY", "Due today", todayFollowUps],
                            ["UPCOMING", "Upcoming", upcomingFollowUps],
                            ["COMPLETED", "Completed", completedFollowUps],
                        ] as [FollowUpFilter, string, number][]).map(([value, label, count]) => (
                            <button
                                type="button"
                                key={value}
                                role="tab"
                                aria-selected={followUpFilter === value}
                                className={followUpFilter === value ? "sales-followup-tab sales-followup-tab-active" : "sales-followup-tab"}
                                onClick={() => setFollowUpFilter(value)}
                            >
                                {label}<span>{count}</span>
                            </button>
                        ))}
                    </div>
                    <span className="sales-followup-updated"><CalendarClock size={14} /> Follow-ups are managed manually</span>
                </div>

                {followUpRequests.length > 0 ? (
                    <div className="sales-followup-list">
                        {followUpRequests.map((request) => {
                            const isCompleted = Boolean(request.followUpCompletedAt);
                            const dueTime = request.followUpAt ? new Date(request.followUpAt).getTime() : 0;
                            const isOverdue = !isCompleted && dueTime < Date.now();

                            return (
                                <article className={`sales-followup-item ${isOverdue ? "sales-followup-item-overdue" : ""} ${isCompleted ? "sales-followup-item-completed" : ""}`} key={request.id}>
                                    <div className="sales-followup-item-main">
                                        <div className={`sales-followup-indicator ${isCompleted ? "sales-followup-indicator-complete" : isOverdue ? "sales-followup-indicator-overdue" : ""}`}>
                                            {isCompleted ? <CircleCheck size={17} /> : <CalendarClock size={17} />}
                                        </div>
                                        <div className="sales-followup-copy">
                                            <div className="sales-followup-customer-line">
                                                <strong>{request.customer}</strong>
                                                <span className={`sales-followup-priority sales-followup-priority-${(request.followUpPriority ?? "NORMAL").toLowerCase()}`}>
                                                    <Flag size={11} /> {getFollowUpPriorityLabel(request.followUpPriority)}
                                                </span>
                                            </div>
                                            <p>{request.followUpNote || requestStatusLabels[request.status]}</p>
                                            <div className="sales-followup-meta">
                                                <span>{request.reference}</span>
                                                <span>{requestStatusLabels[request.status]}</span>
                                                <span>{formatCurrency(getRequestTotal(request))}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sales-followup-item-actions">
                                        <span className={`sales-followup-due ${isOverdue ? "sales-followup-due-overdue" : isCompleted ? "sales-followup-due-completed" : ""}`}>
                                            {isCompleted ? "Completed" : getFollowUpTiming(request.followUpAt)}
                                        </span>
                                        <Button
                                            variant="ghost"
                                            size="small"
                                            className="sales-followup-open"
                                            icon={<ChevronRight size={15} />}
                                            iconPosition="right"
                                            onClick={() => setSelectedRequest(request)}
                                        >
                                            Open request
                                        </Button>
                                        {isCompleted ? (
                                            <Button
                                                variant="secondary"
                                                size="small"
                                                className="sales-followup-complete"
                                                onClick={() => reopenFollowUp(request)}
                                            >
                                                Reopen
                                            </Button>
                                        ) : (
                                            <Button
                                                variant="secondary"
                                                size="small"
                                                className="sales-followup-complete"
                                                icon={<Check size={14} />}
                                                onClick={() => completeFollowUp(request)}
                                            >
                                                Done
                                            </Button>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <EmptyState
                        className="sales-followup-empty"
                        icon={<CircleCheck size={22} />}
                        title={followUpFilter === "COMPLETED" ? "No completed follow-ups yet" : "You're all caught up"}
                        description={followUpFilter === "COMPLETED" ? "Completed customer follow-ups will appear here." : "There are no follow-ups in this view. Schedule one from a request to keep it on your radar."}
                    />
                )}
            </section>

            <div className="sales-list-section">
                <div className="sales-list-heading">
                    <div>
                        <h2>Customer requests</h2>
                        <p>Manage every sale from first enquiry to order.</p>
                    </div>

                    <div className="sales-list-heading-controls">
                        <Button
                            variant="secondary"
                            size="small"
                            className={`sales-filter-button ${filtersOpen ? "sales-filter-button-active" : ""}`}
                            icon={<SlidersHorizontal size={16} />}
                            onClick={() => setFiltersOpen((current) => !current)}
                            aria-expanded={filtersOpen}
                            aria-controls="sales-advanced-filters"
                        >
                            Filters
                            {activeAdvancedFilterCount > 0 && (
                                <span className="sales-filter-count">
                                    {activeAdvancedFilterCount}
                                </span>
                            )}
                        </Button>

                        <div className="ui-sort-control" ref={sortControlRef}>
                            <Button
                                type="button"
                                variant="secondary"
                                size="small"
                                className="ui-sort-trigger"
                                icon={<ArrowDownUp size={15} />}
                                onClick={() => setSortOpen((current) => !current)}
                                aria-expanded={sortOpen}
                                aria-haspopup="menu"
                            >
                                {sortOptions.find((option) => option.value === sortBy)?.label}
                                <ChevronDown size={15} />
                            </Button>

                            {sortOpen && (
                                <div className="ui-sort-menu" role="menu">
                                    {sortOptions.map((option) => (
                                        <button
                                            type="button"
                                            key={option.value}
                                            role="menuitemradio"
                                            aria-checked={sortBy === option.value}
                                            className={`ui-sort-option ${sortBy === option.value ? "ui-sort-option-active" : ""}`}
                                            onClick={() => {
                                                setSortBy(option.value);
                                                setSortOpen(false);
                                            }}
                                        >
                                            <span>{option.label}</span>
                                            {sortBy === option.value && <Check size={14} />}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <Button
                            variant="secondary"
                            size="small"
                            className="sales-export-button"
                            icon={<Download size={15} />}
                            onClick={exportRequests}
                            disabled={filteredRequests.length === 0}
                            title="Export the currently filtered requests as CSV"
                        >
                            Export
                        </Button>
                    </div>
                </div>

                {filtersOpen && (
                    <div
                        className="sales-advanced-filters"
                        id="sales-advanced-filters"
                        aria-label="Advanced request filters"
                    >
                        <FormField label="Payment status">
                            <SelectField
                                value={paymentFilter}
                                onChange={(event) =>
                                    setPaymentFilter(
                                        event.target.value as PaymentStatus | "ALL",
                                    )
                                }
                            >
                                <option value="ALL">All payment statuses</option>
                                {Object.entries(paymentStatusLabels).map(
                                    ([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ),
                                )}
                            </SelectField>
                        </FormField>

                        <FormField label="Created">
                            <SelectField
                                value={dateRangeFilter}
                                onChange={(event) =>
                                    setDateRangeFilter(
                                        event.target.value as DateRangeFilter,
                                    )
                                }
                            >
                                <option value="ALL">Any time</option>
                                <option value="LAST_7_DAYS">Last 7 days</option>
                                <option value="LAST_30_DAYS">Last 30 days</option>
                                <option value="THIS_MONTH">This month</option>
                            </SelectField>
                        </FormField>

                        <FormField label="Minimum amount (R)">
                            <input
                                type="number"
                                min="0"
                                inputMode="decimal"
                                placeholder="No minimum"
                                value={minAmount}
                                onChange={(event) => setMinAmount(event.target.value)}
                            />
                        </FormField>

                        <FormField label="Maximum amount (R)">
                            <input
                                type="number"
                                min="0"
                                inputMode="decimal"
                                placeholder="No maximum"
                                value={maxAmount}
                                onChange={(event) => setMaxAmount(event.target.value)}
                            />
                        </FormField>

                        <div className="sales-filter-panel-footer">
                            <span>
                                {activeAdvancedFilterCount === 0
                                    ? "No additional filters applied"
                                    : `${activeAdvancedFilterCount} additional ${activeAdvancedFilterCount === 1 ? "filter" : "filters"} applied`}
                            </span>
                            <Button
                                type="button"
                                variant="ghost"
                                size="small"
                                onClick={clearAllFilters}
                                disabled={
                                    activeAdvancedFilterCount === 0 &&
                                    activeFilter === "ALL" &&
                                    !search.trim()
                                }
                            >
                                Clear all filters
                            </Button>
                        </div>
                    </div>
                )}

                <DataTable
                    toolbar={
                        <>
                            <div className="ui-data-table-toolbar-filters sales-tabs">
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
                            <div className="ui-data-table-toolbar-search">
                                <SearchField
                                    value={search}
                                    onChange={setSearch}
                                    placeholder="Search requests, customers or products..."
                                    aria-label="Search requests, customers or products"
                                    size="small"
                                />
                            </div>
                        </>
                    }
                    toolbarClassName="sales-data-table-toolbar"
                    className="sales-data-table"
                    wrapperClassName="sales-data-table-wrap"
                    empty={filteredRequests.length === 0}
                    emptyState={
                        <div className="sales-request-empty-content">
                            <EmptyState
                                className="sales-request-empty"
                                icon={<ShoppingBag size={24} />}
                                title="No requests found"
                                description="Try another search or change your status filter."
                            />
                            <Button
                                variant="ghost"
                                size="small"
                                onClick={() => {
                                    setSearch("");
                                    setActiveFilter("ALL");
                                }}
                            >
                                Clear filters
                            </Button>
                        </div>
                    }
                    footer={
                        <span>
                            Showing {filteredRequests.length} of {requests.length} requests
                        </span>
                    }
                >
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
                                data-clickable="true"
                                onClick={() => setSelectedRequest(request)}
                            >
                                <td data-label="Request">
                                    <div className="sales-reference">
                                        <strong>{request.reference}</strong>
                                        <span>{request.createdAt}</span>
                                    </div>
                                </td>
                                <td data-label="Customer">
                                    <div className="sales-customer-cell">
                                        <Avatar
                                            initials={getInitials(request.customer)}
                                            tone="purple"
                                            size="small"
                                            className="sales-customer-avatar"
                                        />
                                        <div>
                                            <strong>{request.customer}</strong>
                                            <span>{request.phone}</span>
                                        </div>
                                    </div>
                                </td>
                                <td data-label="Items">
                                    <div className="sales-items-cell">
                                        <strong>
                                            {request.items.length}{" "}
                                            {request.items.length === 1 ? "item" : "items"}
                                        </strong>
                                        <span>
                                            {request.items.map((item) => item.name).join(", ")}
                                        </span>
                                    </div>
                                </td>
                                <td data-label="Request status">
                                    <StatusBadge
                                        label={requestStatusLabels[request.status]}
                                        tone={getStatusTone(request.status)}
                                        variant="pill"
                                    />
                                </td>
                                <td data-label="Payment">
                                    <StatusBadge
                                        label={paymentStatusLabels[request.paymentStatus]}
                                        tone={getPaymentTone(request.paymentStatus)}
                                        variant="pill"
                                    />
                                </td>
                                <td data-label="Amount">
                                    <strong className="sales-amount">
                                        {formatCurrency(getRequestTotal(request))}
                                    </strong>
                                </td>
                                <td data-label="Open">
                                    <IconButton
                                        className="sales-row-action"
                                        aria-label={`View ${request.reference}`}
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            setSelectedRequest(request);
                                        }}
                                    >
                                        <ChevronRight size={18} />
                                    </IconButton>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </DataTable>
            </div>

            {createOpen && (
                <SideDrawer
                    open={createOpen}
                    onClose={closeCreate}
                    eyebrow="NEW SALE"
                    title="Create request"
                    description="Capture what your customer wants to buy."
                    footer={
                        <div className="sales-create-footer">
                            <Button variant="secondary" onClick={closeCreate}>
                                Cancel
                            </Button>
                            <Button
                                variant="primary"
                                icon={<ArrowRight size={17} />}
                                iconPosition="right"
                                onClick={createRequest}
                            >
                                Create request
                            </Button>
                        </div>
                    }
                >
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

                                <FormField label="Customer name *">
                                    <input
                                        value={customer}
                                        onChange={(event) =>
                                            setCustomer(event.target.value)
                                        }
                                        placeholder="e.g. Thandi Mokoena"
                                    />
                                </FormField>

                                <FormField label="WhatsApp number *">
                                    <input
                                        value={phone}
                                        onChange={(event) =>
                                            setPhone(event.target.value)
                                        }
                                        placeholder="+27 82 000 0000"
                                    />
                                </FormField>

                                <FormField label="Email address">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(event) =>
                                            setEmail(event.target.value)
                                        }
                                        placeholder="customer@example.com"
                                    />
                                </FormField>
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
                                    <FormField label="Product">
                                        <SelectField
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
                                        </SelectField>
                                    </FormField>

                                    <div className="sales-quantity-field">
                                        <FormField label="Qty">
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
                                        </FormField>
                                    </div>

                                    <IconButton
                                        className="sales-add-item-button"
                                        onClick={addItem}
                                        aria-label="Add product to request"
                                    >
                                        <Plus size={17} />
                                    </IconButton>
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
                                                <IconButton
                                                    className="sales-remove-item-button"
                                                    onClick={() => removeItem(item.id)}
                                                    aria-label={`Remove ${item.name}`}
                                                >
                                                    <X size={15} />
                                                </IconButton>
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

                                <FormField label="Delivery fee (R)">
                                    <input
                                        type="number"
                                        min="0"
                                        value={deliveryFee}
                                        onChange={(event) =>
                                            setDeliveryFee(event.target.value)
                                        }
                                    />
                                </FormField>

                                <FormField label="Internal notes">
                                    <textarea
                                        rows={3}
                                        value={notes}
                                        onChange={(event) =>
                                            setNotes(event.target.value)
                                        }
                                        placeholder="Anything useful to remember about this request..."
                                    />
                                </FormField>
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

                </SideDrawer>
            )}

            {selectedRequest && (
                <SideDrawer
                    open={Boolean(selectedRequest)}
                    onClose={() => setSelectedRequest(null)}
                    eyebrow={selectedRequest.reference}
                    title="Request details"
                    description={`Created ${selectedRequest.createdAt}`}
                    footer={
                        <div className="sales-detail-actions">
                            {selectedRequest.status === "NEW" && (
                                <Button
                                    variant="primary"
                                    icon={<ArrowRight size={17} />}
                                    iconPosition="right"
                                    onClick={() => markAwaitingPayment(selectedRequest)}
                                >
                                    Mark awaiting payment
                                </Button>
                            )}

                            {selectedRequest.status ===
                                "AWAITING_PAYMENT" && (
                                <Button
                                    variant="primary"
                                    icon={<FileText size={17} />}
                                    onClick={() => markEvidenceReceived(selectedRequest)}
                                >
                                    Mark POP received
                                </Button>
                            )}

                            {selectedRequest.status === "PAYMENT_REVIEW" && (
                                <>
                                    <Button
                                        variant="danger"
                                        icon={<XCircle size={16} />}
                                        onClick={() => rejectPayment(selectedRequest)}
                                    >
                                        Reject
                                    </Button>
                                    <Button
                                        variant="primary"
                                        icon={<Check size={17} />}
                                        onClick={() => verifyPayment(selectedRequest)}
                                    >
                                        Verify
                                    </Button>
                                </>
                            )}

                            {selectedRequest.status === "PAYMENT_ISSUE" && (
                                <Button
                                    variant="primary"
                                    icon={<FileText size={17} />}
                                    onClick={() => markEvidenceReceived(selectedRequest)}
                                >
                                    Review new evidence
                                </Button>
                            )}

                            {selectedRequest.status === "READY_FOR_ORDER" && (
                                <Button
                                    variant="primary"
                                    icon={<ShoppingBag size={17} />}
                                    onClick={() => convertToOrder(selectedRequest)}
                                >
                                    Convert to order
                                </Button>
                            )}

                            {(selectedRequest.status === "CONVERTED" ||
                                selectedRequest.status === "CANCELLED") && (
                                <Button
                                    variant="secondary"
                                    className="sales-close-action"
                                    onClick={() => setSelectedRequest(null)}
                                >
                                    Close
                                </Button>
                            )}

                            {selectedRequest.status !== "CONVERTED" &&
                                selectedRequest.status !== "CANCELLED" && (
                                    <Button
                                        variant="danger"
                                        size="small"
                                        className="sales-cancel-request-button"
                                        icon={<XCircle size={15} />}
                                        onClick={() => cancelRequest(selectedRequest)}
                                    >
                                        Cancel
                                    </Button>
                                )}
                        </div>
                    }
                >
                            <div className="sales-detail-statuses">
                                <StatusBadge label={requestStatusLabels[selectedRequest.status]} tone={getStatusTone(selectedRequest.status)} variant="pill" />
                                <StatusBadge label={paymentStatusLabels[selectedRequest.paymentStatus]} tone={getPaymentTone(selectedRequest.paymentStatus)} variant="pill" />
                            </div>

                            <section className="sales-detail-section">
                                <div className="sales-detail-section-heading">
                                    <h3>Customer</h3>
                                    <Button
                                        variant="ghost"
                                        size="small"
                                        className="sales-text-action"
                                        icon={<MessageCircle size={15} />}
                                        onClick={() => setSelectedRequest(null)}
                                    >
                                        Conversation
                                    </Button>
                                </div>

                                <div className="sales-detail-customer">
                                    <Avatar initials={getInitials(selectedRequest.customer)} tone="purple" size="large" className="sales-customer-avatar sales-customer-avatar-large" />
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

                            <section className="sales-detail-section sales-payment-section">
                                <div className="sales-detail-section-heading">
                                    <h3>Payment</h3>
                                    <StatusBadge label={paymentStatusLabels[selectedRequest.paymentStatus]} tone={getPaymentTone(selectedRequest.paymentStatus)} variant="pill" />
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

                            <section className="sales-detail-section sales-detail-followup">
                                <div className="sales-detail-section-heading">
                                    <div>
                                        <h3>Next follow-up</h3>
                                        <p>Set a reminder for the next customer touchpoint.</p>
                                    </div>
                                    {selectedRequest.followUpCompletedAt && <span className="sales-followup-completed-label">Completed</span>}
                                </div>

                                <FormField label="Follow-up date & time">
                                    <FollowUpDateTimePicker
                                        value={followUpAtDraft}
                                        onChange={setFollowUpAtDraft}
                                    />
                                </FormField>

                                <div className="sales-followup-editor-grid">
                                    <FormField label="Priority">
                                        <SelectField
                                            value={followUpPriorityDraft}
                                            onChange={(event) => setFollowUpPriorityDraft(event.target.value as FollowUpPriority)}
                                        >
                                            <option value="LOW">Low</option>
                                            <option value="NORMAL">Normal</option>
                                            <option value="HIGH">High</option>
                                        </SelectField>
                                    </FormField>
                                    <FormField label="Reminder note">
                                        <input
                                            value={followUpNoteDraft}
                                            onChange={(event) => setFollowUpNoteDraft(event.target.value)}
                                            placeholder="What needs to happen next?"
                                        />
                                    </FormField>
                                </div>

                                <div className="sales-followup-editor-actions">
                                    <Button
                                        type="button"
                                        variant="secondary"
                                        size="small"
                                        icon={<CalendarClock size={15} />}
                                        onClick={() => saveFollowUp(selectedRequest)}
                                    >
                                        Save follow-up
                                    </Button>
                                    {selectedRequest.followUpCompletedAt ? (
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="small"
                                            className="sales-text-action"
                                            onClick={() => reopenFollowUp(selectedRequest)}
                                        >
                                            Reopen follow-up
                                        </Button>
                                    ) : (
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="small"
                                            className="sales-text-action"
                                            icon={<Check size={15} />}
                                            onClick={() => completeFollowUp(selectedRequest)}
                                        >
                                            Mark complete
                                        </Button>
                                    )}
                                </div>
                            </section>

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

                </SideDrawer>
            )}
        </div>
    );
}