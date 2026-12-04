"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
    ArrowDownLeft,
    ArrowDownUp,
    Check,
    CheckCircle2,
    Clock3,
    Copy,
    Download,
    Eye,
    FileImage,
    Flag,
    ChevronDown,
    ChevronRight,
    Search,
    ShieldCheck,
    X,
    XCircle,
} from "lucide-react";

import {
    Button,
    DataTable,
    EmptyState,
    FormField,
    IconButton,
    MetricCard,
    SearchField,
    SideDrawer,
    StatusBadge as SharedStatusBadge,
} from "@/components/ui";

import "./payments.css";

type PaymentStatus =
    | "Awaiting review"
    | "Under review"
    | "Verified"
    | "Rejected"
    | "Flagged";

type PaymentEntry = {
    id: string;
    reference: string;
    orderReference: string;
    customer: string;
    email: string;
    orderTotal: number;
    amountSubmitted: number;
    method: string;
    transactionReference: string;
    submittedAt: string;
    status: PaymentStatus;
    proofFile: string;
    note: string;
    history: {
        action: string;
        detail: string;
        date: string;
        by: string;
    }[];
    splitPayments?: {
        reference: string;
        amount: number;
        date: string;
        status: string;
    }[];
};

const initialPayments: PaymentEntry[] = [
    {
        id: "PAY-1048",
        reference: "PAY-1048",
        orderReference: "ORD-2086",
        customer: "Thandi Mokoena",
        email: "thandi.m@example.com",
        orderTotal: 1250,
        amountSubmitted: 1250,
        method: "EFT",
        transactionReference: "FNB-87419302",
        submittedAt: "20 Nov 2026, 14:32",
        status: "Awaiting review",
        proofFile: "payment-proof-PAY-1048.jpg",
        note: "Payment made from my FNB account.",
        history: [
            {
                action: "Proof submitted",
                detail: "Customer uploaded proof of payment.",
                date: "20 Nov 2026, 14:32",
                by: "Thandi Mokoena",
            },
            {
                action: "Order created",
                detail: "Order ORD-2086 was created.",
                date: "20 Nov 2026, 13:58",
                by: "System",
            },
        ],
    },
    {
        id: "PAY-1047",
        reference: "PAY-1047",
        orderReference: "ORD-2085",
        customer: "Lerato Khumalo",
        email: "lerato.k@example.com",
        orderTotal: 1850,
        amountSubmitted: 1000,
        method: "EFT",
        transactionReference: "STD-22849103",
        submittedAt: "20 Nov 2026, 12:16",
        status: "Under review",
        proofFile: "payment-proof-PAY-1047.pdf",
        note: "First instalment. I will send the balance tomorrow.",
        history: [
            {
                action: "Review started",
                detail: "Payment was opened for review.",
                date: "20 Nov 2026, 12:40",
                by: "Daniel Mathebula",
            },
            {
                action: "Proof submitted",
                detail: "Customer submitted a partial payment.",
                date: "20 Nov 2026, 12:16",
                by: "Lerato Khumalo",
            },
        ],
        splitPayments: [
            {
                reference: "STD-22849103",
                amount: 1000,
                date: "20 Nov 2026",
                status: "Awaiting review",
            },
        ],
    },
    {
        id: "PAY-1046",
        reference: "PAY-1046",
        orderReference: "ORD-2084",
        customer: "Nomsa Dlamini",
        email: "nomsa.d@example.com",
        orderTotal: 760,
        amountSubmitted: 760,
        method: "Instant EFT",
        transactionReference: "OZ-99218472",
        submittedAt: "19 Nov 2026, 16:08",
        status: "Verified",
        proofFile: "payment-proof-PAY-1046.jpg",
        note: "Thank you!",
        history: [
            {
                action: "Payment verified",
                detail: "Payment was manually verified.",
                date: "19 Nov 2026, 16:35",
                by: "Daniel Mathebula",
            },
            {
                action: "Proof submitted",
                detail: "Customer submitted payment confirmation.",
                date: "19 Nov 2026, 16:08",
                by: "Nomsa Dlamini",
            },
        ],
    },
    {
        id: "PAY-1045",
        reference: "PAY-1045",
        orderReference: "ORD-2083",
        customer: "Ayanda Ndlovu",
        email: "ayanda.n@example.com",
        orderTotal: 2400,
        amountSubmitted: 1400,
        method: "EFT",
        transactionReference: "ABSA-11482930",
        submittedAt: "19 Nov 2026, 11:22",
        status: "Awaiting review",
        proofFile: "payment-proof-PAY-1045.pdf",
        note: "Deposit payment for my order.",
        history: [
            {
                action: "Proof submitted",
                detail: "Customer submitted a deposit payment.",
                date: "19 Nov 2026, 11:22",
                by: "Ayanda Ndlovu",
            },
        ],
        splitPayments: [
            {
                reference: "ABSA-11482930",
                amount: 1400,
                date: "19 Nov 2026",
                status: "Awaiting review",
            },
        ],
    },
    {
        id: "PAY-1044",
        reference: "PAY-1044",
        orderReference: "ORD-2082",
        customer: "Palesa Molefe",
        email: "palesa.m@example.com",
        orderTotal: 540,
        amountSubmitted: 540,
        method: "EFT",
        transactionReference: "CAP-88201349",
        submittedAt: "18 Nov 2026, 15:47",
        status: "Rejected",
        proofFile: "payment-proof-PAY-1044.jpg",
        note: "Please check the attached payment.",
        history: [
            {
                action: "Proof rejected",
                detail: "The uploaded proof did not show a completed transaction.",
                date: "18 Nov 2026, 16:10",
                by: "Daniel Mathebula",
            },
            {
                action: "Proof submitted",
                detail: "Customer uploaded payment confirmation.",
                date: "18 Nov 2026, 15:47",
                by: "Palesa Molefe",
            },
        ],
    },
    {
        id: "PAY-1043",
        reference: "PAY-1043",
        orderReference: "ORD-2081",
        customer: "Zanele Sithole",
        email: "zanele.s@example.com",
        orderTotal: 980,
        amountSubmitted: 980,
        method: "EFT",
        transactionReference: "NED-77029184",
        submittedAt: "18 Nov 2026, 10:14",
        status: "Flagged",
        proofFile: "payment-proof-PAY-1043.pdf",
        note: "Please confirm receipt.",
        history: [
            {
                action: "Flagged for follow-up",
                detail: "Transaction reference needs to be checked.",
                date: "18 Nov 2026, 10:42",
                by: "Daniel Mathebula",
            },
            {
                action: "Proof submitted",
                detail: "Customer uploaded payment confirmation.",
                date: "18 Nov 2026, 10:14",
                by: "Zanele Sithole",
            },
        ],
    },
];

const filters = [
    "All payments",
    "Awaiting review",
    "Under review",
    "Verified",
    "Partial payments",
    "Needs attention",
    "Rejected",
    "Flagged",
] as const;

const metricVariants = {
    amber: "orange",
    blue: "blue",
    green: "green",
    purple: "purple",
} as const;

const currency = (amount: number) =>
    new Intl.NumberFormat("en-ZA", {
        style: "currency",
        currency: "ZAR",
        maximumFractionDigits: 2,
    }).format(amount);

function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
    const tone = {
        "Awaiting review": "pending",
        "Under review": "review",
        Verified: "success",
        Rejected: "danger",
        Flagged: "warning",
    }[status] as "pending" | "review" | "success" | "danger" | "warning";

    return <SharedStatusBadge label={status} tone={tone} variant="pill" />;
}

export default function Payments() {
    const [payments, setPayments] = useState(initialPayments);
    const [activeFilter, setActiveFilter] =
        useState<(typeof filters)[number]>("All payments");
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("newest");
    const [sortOpen, setSortOpen] = useState(false);
    const sortControlRef = useRef<HTMLDivElement>(null);
    const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(
        null
    );
    const [rejectionReason, setRejectionReason] = useState("");
    const [showRejectForm, setShowRejectForm] = useState(false);
    const [showProof, setShowProof] = useState(false);
    const [notice, setNotice] = useState("");
    const [reviewChecks, setReviewChecks] = useState({
        amount: false,
        reference: false,
        recipient: false,
    });

    const reviewReady =
        reviewChecks.amount && reviewChecks.reference && reviewChecks.recipient;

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

    const openPayment = (paymentId: string) => {
        setReviewChecks({ amount: false, reference: false, recipient: false });
        setSelectedPaymentId(paymentId);
    };

    const selectedPayment =
        payments.find((payment) => payment.id === selectedPaymentId) ?? null;

    const filteredPayments = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        return payments.filter((payment) => {
            const matchesFilter =
                activeFilter === "All payments" ||
                (activeFilter === "Partial payments"
                    ? payment.amountSubmitted < payment.orderTotal
                    : activeFilter === "Needs attention"
                        ? payment.status === "Flagged" ||
                          payment.status === "Rejected" ||
                          payment.amountSubmitted < payment.orderTotal
                        : payment.status === activeFilter);

            const matchesSearch =
                !query ||
                [
                    payment.reference,
                    payment.orderReference,
                    payment.customer,
                    payment.email,
                    payment.method,
                    payment.transactionReference,
                    payment.proofFile,
                    payment.note,
                ]
                    .join(" ")
                    .toLowerCase()
                    .includes(query);

            return matchesFilter && matchesSearch;
        }).sort((a, b) => {
            if (sortBy === "oldest") {
                return new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime();
            }
            if (sortBy === "highest") {
                return b.amountSubmitted - a.amountSubmitted;
            }
            if (sortBy === "lowest") {
                return a.amountSubmitted - b.amountSubmitted;
            }
            return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
        });
    }, [payments, activeFilter, searchTerm, sortBy]);

    const metrics = useMemo(() => {
        const awaiting = payments.filter(
            (payment) => payment.status === "Awaiting review"
        );
        const reviewing = payments.filter(
            (payment) => payment.status === "Under review"
        );
        const verified = payments.filter(
            (payment) => payment.status === "Verified"
        );
        const attention = payments.filter(
            (payment) =>
                payment.status === "Rejected" ||
                payment.status === "Flagged"
        );

        return [
            {
                label: "Awaiting review",
                value: awaiting.length,
                amount: awaiting.reduce(
                    (total, payment) => total + payment.amountSubmitted,
                    0
                ),
                icon: Clock3,
                tone: "amber",
            },
            {
                label: "Under review",
                value: reviewing.length,
                amount: reviewing.reduce(
                    (total, payment) => total + payment.amountSubmitted,
                    0
                ),
                icon: Eye,
                tone: "blue",
            },
            {
                label: "Verified",
                value: verified.length,
                amount: verified.reduce(
                    (total, payment) => total + payment.amountSubmitted,
                    0
                ),
                icon: CheckCircle2,
                tone: "green",
            },
            {
                label: "Needs attention",
                value: attention.length,
                amount: attention.reduce(
                    (total, payment) => total + payment.amountSubmitted,
                    0
                ),
                icon: Flag,
                tone: "purple",
            },
        ];
    }, [payments]);

    const updatePayment = (
        id: string,
        status: PaymentStatus,
        action: string,
        detail: string
    ) => {
        const date = new Date().toLocaleString("en-ZA", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });

        setPayments((current) =>
            current.map((payment) =>
                payment.id === id
                    ? {
                          ...payment,
                          status,
                          history: [
                              {
                                  action,
                                  detail,
                                  date,
                                  by: "Daniel Mathebula",
                              },
                              ...payment.history,
                          ],
                      }
                    : payment
            )
        );

        setNotice(`${id} updated: ${status}.`);
        setShowRejectForm(false);
        setRejectionReason("");
    };

    const verifyPayment = () => {
        if (!selectedPayment) return;

        updatePayment(
            selectedPayment.id,
            "Verified",
            "Payment verified",
            "Payment was manually reviewed and marked as verified."
        );
    };

    const flagPayment = () => {
        if (!selectedPayment) return;

        updatePayment(
            selectedPayment.id,
            "Flagged",
            "Flagged for follow-up",
            "Payment was flagged for further investigation."
        );
    };

    const rejectPayment = () => {
        if (!selectedPayment || !rejectionReason.trim()) return;

        updatePayment(
            selectedPayment.id,
            "Rejected",
            "Proof rejected",
            rejectionReason.trim()
        );
    };

    const startReview = () => {
        if (!selectedPayment) return;

        updatePayment(
            selectedPayment.id,
            "Under review",
            "Review started",
            "Payment was opened for manual review."
        );
    };

    const exportPayments = () => {
        const headers = [
            "Payment reference",
            "Order reference",
            "Customer",
            "Email",
            "Submitted at",
            "Payment method",
            "Transaction reference",
            "Order total (ZAR)",
            "Amount submitted (ZAR)",
            "Outstanding (ZAR)",
            "Status",
        ];
        const rows = filteredPayments.map((payment) => [
            payment.reference,
            payment.orderReference,
            payment.customer,
            payment.email,
            payment.submittedAt,
            payment.method,
            payment.transactionReference,
            payment.orderTotal,
            payment.amountSubmitted,
            Math.max(payment.orderTotal - payment.amountSubmitted, 0),
            payment.status,
        ]);
        const csv = [headers, ...rows]
            .map((row) => row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(","))
            .join("\r\n");
        const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `leedie-payment-report-${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        setNotice(`Exported ${filteredPayments.length} payment records.`);
    };

    const copyTransactionReference = async () => {
        if (!selectedPayment || !navigator.clipboard?.writeText) {
            setNotice("Copy to clipboard is unavailable in this browser.");
            return;
        }

        try {
            await navigator.clipboard.writeText(selectedPayment.transactionReference);
            setNotice(`Transaction reference copied: ${selectedPayment.transactionReference}`);
        } catch {
            setNotice("Could not copy the transaction reference.");
        }
    };

    const closeDrawer = () => {
        setSelectedPaymentId(null);
        setShowRejectForm(false);
        setShowProof(false);
        setRejectionReason("");
    };

    return (
        <div className="payments-page">
            <div className="payments-page-heading">
                <div>
                    <span className="payments-eyebrow">FINANCE</span>
                    <h1>Payment review</h1>
                    <p>
                        Review customer payment confirmations and verify
                        payments before moving orders forward.
                    </p>
                </div>
            </div>

            {notice && (
                <div className="payments-notice" role="status">
                    <CheckCircle2 size={17} />
                    {notice}
                    <IconButton
                        className="payments-notice-dismiss"
                        onClick={() => setNotice("")}
                        aria-label="Dismiss notification"
                    >
                        <X size={16} />
                    </IconButton>
                </div>
            )}

            <div className="payment-metrics">
                {metrics.map((metric) => {
                    const Icon = metric.icon;
                    const variant =
                        metricVariants[metric.tone as keyof typeof metricVariants];

                    return (
                        <MetricCard
                            key={metric.label}
                            label={metric.label}
                            value={metric.value}
                            supportingText={`${currency(metric.amount)} submitted`}
                            icon={<Icon size={18} />}
                            variant={variant}
                        />
                    );
                })}
            </div>

            <section className="payments-panel">
                <div className="payments-panel-heading">
                    <div>
                        <h2>Payment submissions</h2>
                        <p>
                            Check the submitted proof against the payment
                            details.
                        </p>
                    </div>
                    <div className="payments-table-actions">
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
                                aria-label="Sort payments"
                            >
                                {{
                                    newest: "Newest first",
                                    oldest: "Oldest first",
                                    highest: "Highest amount",
                                    lowest: "Lowest amount",
                                }[sortBy]}
                                <ChevronDown size={15} />
                            </Button>

                            {sortOpen && (
                                <div className="ui-sort-menu" role="menu">
                                    {[
                                        { label: "Newest first", value: "newest" },
                                        { label: "Oldest first", value: "oldest" },
                                        { label: "Highest amount", value: "highest" },
                                        { label: "Lowest amount", value: "lowest" },
                                    ].map((option) => (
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
                            icon={<Download size={15} />}
                            onClick={exportPayments}
                            disabled={filteredPayments.length === 0}
                        >
                            Export
                        </Button>
                    </div>
                </div>

                <DataTable
                    toolbar={
                        <>

                            <div className="ui-data-table-toolbar-filters payments-tabs" role="tablist" aria-label="Filter payments">
                                {filters.map((filter) => {
                                    const count = filter === "All payments"
                                        ? payments.length
                                        : filter === "Partial payments"
                                            ? payments.filter((payment) => payment.amountSubmitted < payment.orderTotal).length
                                            : filter === "Needs attention"
                                                ? payments.filter((payment) =>
                                                    payment.status === "Flagged" ||
                                                    payment.status === "Rejected" ||
                                                    payment.amountSubmitted < payment.orderTotal
                                                ).length
                                                : payments.filter((payment) => payment.status === filter).length;

                                    return (
                                        <button
                                            key={filter}
                                            className={
                                                activeFilter === filter
                                                    ? "payment-tab active"
                                                    : "payment-tab"
                                            }
                                            onClick={() => setActiveFilter(filter)}
                                            role="tab"
                                            aria-selected={activeFilter === filter}
                                        >
                                            {filter}
                                            <span>{count}</span>
                                        </button>
                                    );
                                })}
                            </div>
                            <div className="ui-data-table-toolbar-search">
                                <SearchField
                                    value={searchTerm}
                                    onChange={setSearchTerm}
                                    placeholder="Search payments..."
                                    aria-label="Search payments"
                                    size="small"
                                />
                            </div>
                        </>
                    }
                    toolbarClassName="payments-toolbar"
                    className="payments-table sales-data-table"
                    wrapperClassName="payments-table-wrap"
                    empty={filteredPayments.length === 0}
                    emptyState={
                        <EmptyState
                            icon={<Search size={25} />}
                            title="No payments found"
                            description="Try changing your filters or search term."
                            className="payments-empty"
                        />
                    }
                    footer={
                        <span>
                            Showing {filteredPayments.length} of {payments.length} payments
                        </span>
                    }
                >
                        <thead>
                            <tr>
                                <th>Payment / order</th>
                                <th>Customer</th>
                                <th>Submitted</th>
                                <th>Amount submitted</th>
                                <th>Method</th>
                                <th>Status</th>
                                <th>Open</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPayments.map((payment) => {
                                const outstanding = Math.max(
                                    payment.orderTotal - payment.amountSubmitted,
                                    0
                                );

                                return (
                                    <tr
                                        data-clickable="true"
                                        key={payment.id}
                                        onClick={() =>
                                            openPayment(payment.id)
                                        }
                                    >
                                        <td data-label="Payment / order">
                                            <div className="payment-reference-cell">
                                                <strong>{payment.reference}</strong>
                                                <small>{payment.orderReference}</small>
                                            </div>
                                        </td>
                                        <td data-label="Customer">
                                            <div className="payment-customer-cell">
                                                <strong>{payment.customer}</strong>
                                                <small>{payment.email}</small>
                                            </div>
                                        </td>
                                        <td data-label="Submitted">
                                            <span>{payment.submittedAt}</span>
                                        </td>
                                        <td data-label="Amount submitted">
                                            <div className="payment-amount-cell">
                                                <strong>
                                                    {currency(payment.amountSubmitted)}
                                                </strong>
                                                {outstanding > 0 && (
                                                    <small className="payment-outstanding">
                                                        {currency(outstanding)} outstanding
                                                    </small>
                                                )}
                                            </div>
                                        </td>
                                        <td data-label="Method">
                                            <span>{payment.method}</span>
                                        </td>
                                        <td data-label="Status">
                                            <PaymentStatusBadge status={payment.status} />
                                        </td>
                                        <td data-label="Open">
                                            <IconButton
                                                aria-label={`Review ${payment.reference}`}
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    openPayment(payment.id);
                                                }}
                                            >
                                                <ChevronRight size={19} />
                                            </IconButton>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                </DataTable>
            </section>

            <SideDrawer
                open={!!selectedPayment}
                onClose={closeDrawer}
                eyebrow="PAYMENT REVIEW"
                title={selectedPayment?.reference ?? ""}
                description={selectedPayment ? `Order ${selectedPayment.orderReference}` : undefined}
                width="500px"
                className="payment-detail-drawer"
                footer={selectedPayment ? (
                    <div className="payment-drawer-actions">
                        {showRejectForm ? (
                            <>
                                <Button
                                    variant="secondary"
                                    size="medium"
                                    onClick={() => {
                                        setShowRejectForm(false);
                                        setRejectionReason("");
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="danger"
                                    size="medium"
                                    icon={<XCircle size={16} />}
                                    disabled={!rejectionReason.trim()}
                                    onClick={rejectPayment}
                                >
                                    Confirm rejection
                                </Button>
                            </>
                        ) : (
                            <>
                                {selectedPayment.status === "Awaiting review" && (
                                    <Button
                                        variant="secondary"
                                        size="medium"
                                        icon={<Eye size={16} />}
                                        onClick={startReview}
                                    >
                                        Start review
                                    </Button>
                                )}
                                <Button
                                    variant="secondary"
                                    size="medium"
                                    icon={<Flag size={16} />}
                                    onClick={flagPayment}
                                    disabled={selectedPayment.status === "Flagged"}
                                >
                                    Flag
                                </Button>
                                <Button
                                    variant="danger"
                                    size="medium"
                                    icon={<XCircle size={16} />}
                                    onClick={() => setShowRejectForm(true)}
                                    disabled={selectedPayment.status === "Rejected" || selectedPayment.status === "Verified"}
                                >
                                    Reject
                                </Button>
                                <Button
                                    variant="primary"
                                    size="medium"
                                    icon={<Check size={16} />}
                                    onClick={verifyPayment}
                                    disabled={selectedPayment.status === "Verified" || !reviewReady}
                                >
                                    Verify
                                </Button>
                            </>
                        )}
                    </div>
                ) : null}
            >
                {selectedPayment && (
                    <>
                            <div className="payment-drawer-status">
                                <PaymentStatusBadge status={selectedPayment.status} />
                                <span>Submitted {selectedPayment.submittedAt}</span>
                            </div>

                            <section className="payment-detail-section">
                                <div className="payment-section-heading">
                                    <h3>Proof of payment</h3>
                                    <button
                                        type="button"
                                        className="payment-proof-toggle"
                                        onClick={() => setShowProof(!showProof)}
                                    >
                                        <Eye size={15} />
                                        {showProof ? "Hide preview" : "View proof"}
                                    </button>
                                </div>

                                <button
                                    className="payment-proof-card"
                                    onClick={() => setShowProof(!showProof)}
                                >
                                    <span className="payment-proof-icon">
                                        <FileImage size={24} />
                                    </span>
                                    <span className="payment-proof-copy">
                                        <strong>{selectedPayment.proofFile}</strong>
                                        <small>Customer-submitted attachment</small>
                                    </span>
                                    <Eye size={17} />
                                </button>

                                {showProof && (
                                    <div className="payment-proof-preview">
                                        <div className="proof-preview-top">
                                            <span>PAYMENT CONFIRMATION</span>
                                            <ShieldCheck size={20} />
                                        </div>
                                        <div className="proof-preview-brand">
                                            <span className="proof-preview-mark">G</span>
                                            <strong>Bank payment receipt</strong>
                                        </div>
                                        <div className="proof-preview-amount">
                                            {currency(selectedPayment.amountSubmitted)}
                                        </div>
                                        <span className="proof-preview-label">
                                            Amount transferred
                                        </span>
                                        <div className="proof-preview-lines">
                                            <div>
                                                <span>Reference</span>
                                                <strong>
                                                    {selectedPayment.transactionReference}
                                                </strong>
                                            </div>
                                            <div>
                                                <span>Payment method</span>
                                                <strong>{selectedPayment.method}</strong>
                                            </div>
                                            <div>
                                                <span>Beneficiary</span>
                                                <strong>Glowa Vee</strong>
                                            </div>
                                            <div>
                                                <span>Submitted by</span>
                                                <strong>{selectedPayment.customer}</strong>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {selectedPayment.note && (
                                    <div className="payment-customer-note">
                                        <span>Customer note</span>
                                        <p>“{selectedPayment.note}”</p>
                                    </div>
                                )}
                            </section>

                            <section className="payment-detail-section">
                                <h3>Payment breakdown</h3>
                                <div className="payment-breakdown">
                                    <div>
                                        <span>Order total</span>
                                        <strong>
                                            {currency(selectedPayment.orderTotal)}
                                        </strong>
                                    </div>
                                    <div>
                                        <span>Amount submitted</span>
                                        <strong>
                                            {currency(selectedPayment.amountSubmitted)}
                                        </strong>
                                    </div>
                                    <div className="payment-breakdown-total">
                                        <span>Outstanding balance</span>
                                        <strong>
                                            {currency(
                                                Math.max(
                                                    selectedPayment.orderTotal -
                                                        selectedPayment.amountSubmitted,
                                                    0
                                                )
                                            )}
                                        </strong>
                                    </div>
                                </div>

                                {selectedPayment.amountSubmitted <
                                    selectedPayment.orderTotal && (
                                    <div className="payment-partial-note">
                                        <ArrowDownLeft size={16} />
                                        Partial payment. The remaining balance
                                        has not been submitted.
                                    </div>
                                )}

                                {selectedPayment.splitPayments && (
                                    <div className="payment-split-list">
                                        <strong>Payment instalments</strong>
                                        {selectedPayment.splitPayments.map(
                                            (entry) => (
                                                <div key={entry.reference}>
                                                    <span>
                                                        {entry.reference}
                                                        <small>{entry.date}</small>
                                                    </span>
                                                    <span>
                                                        <strong>
                                                            {currency(entry.amount)}
                                                        </strong>
                                                        <small>{entry.status}</small>
                                                    </span>
                                                </div>
                                            )
                                        )}
                                    </div>
                                )}
                            </section>

                            <section className="payment-detail-section payment-review-checklist">
                                <div className="payment-section-heading">
                                    <h3>Verification checklist</h3>
                                    <span className={reviewReady ? "payment-checklist-complete" : "payment-checklist-progress"}>
                                        {Object.values(reviewChecks).filter(Boolean).length}/3 complete
                                    </span>
                                </div>
                                <p className="payment-checklist-hint">
                                    Confirm each item against the actual bank transaction before verifying.
                                </p>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={reviewChecks.amount}
                                        onChange={(event) => setReviewChecks((current) => ({
                                            ...current,
                                            amount: event.target.checked,
                                        }))}
                                    />
                                    <span>
                                        <strong>Amount matches</strong>
                                        <small>Confirm the received amount against the order balance.</small>
                                    </span>
                                </label>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={reviewChecks.reference}
                                        onChange={(event) => setReviewChecks((current) => ({
                                            ...current,
                                            reference: event.target.checked,
                                        }))}
                                    />
                                    <span>
                                        <strong>Reference matches</strong>
                                        <small>Check the transaction reference in the bank record.</small>
                                    </span>
                                </label>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={reviewChecks.recipient}
                                        onChange={(event) => setReviewChecks((current) => ({
                                            ...current,
                                            recipient: event.target.checked,
                                        }))}
                                    />
                                    <span>
                                        <strong>Recipient confirmed</strong>
                                        <small>Confirm the payment reached the correct business account.</small>
                                    </span>
                                </label>
                            </section>

                            <section className="payment-detail-section">
                                <div className="payment-section-heading">
                                    <h3>Transaction details</h3>
                                    <Button
                                        variant="ghost"
                                        size="small"
                                        icon={<Copy size={14} />}
                                        onClick={copyTransactionReference}
                                    >
                                        Copy reference
                                    </Button>
                                </div>
                                <div className="payment-transaction-details">
                                    <div>
                                        <span>Customer</span>
                                        <strong>{selectedPayment.customer}</strong>
                                    </div>
                                    <div>
                                        <span>Email</span>
                                        <strong>{selectedPayment.email}</strong>
                                    </div>
                                    <div>
                                        <span>Payment method</span>
                                        <strong>{selectedPayment.method}</strong>
                                    </div>
                                    <div>
                                        <span>Transaction reference</span>
                                        <strong>
                                            {selectedPayment.transactionReference}
                                        </strong>
                                    </div>
                                    <div>
                                        <span>Submitted</span>
                                        <strong>{selectedPayment.submittedAt}</strong>
                                    </div>
                                </div>
                            </section>

                            <section className="payment-detail-section">
                                <h3>Review history</h3>
                                <div className="payment-history">
                                    {selectedPayment.history.map((entry, index) => (
                                        <div
                                            className="payment-history-item"
                                            key={`${entry.action}-${index}`}
                                        >
                                            <span className="payment-history-marker">
                                                {index === 0 ? (
                                                    <CheckCircle2 size={14} />
                                                ) : (
                                                    <Clock3 size={14} />
                                                )}
                                            </span>
                                            <div>
                                                <strong>{entry.action}</strong>
                                                <p>{entry.detail}</p>
                                                <small>
                                                    {entry.by} · {entry.date}
                                                </small>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {showRejectForm && (
                                <section className="payment-rejection-form">
                                    <FormField label="Reason for rejection">
                                        <textarea
                                            id="payment-rejection-reason"
                                            value={rejectionReason}
                                            onChange={(event) =>
                                                setRejectionReason(event.target.value)
                                            }
                                            placeholder="Explain what needs to be corrected..."
                                            rows={3}
                                        />
                                    </FormField>
                                    <small>
                                        This reason will be included in the
                                        payment review history.
                                    </small>
                                </section>
                            )}
                    </>
                )}
            </SideDrawer>
        </div>
    );
}
