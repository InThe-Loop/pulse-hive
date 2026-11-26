"use client";

import { useMemo, useState } from "react";
import {
    ArrowDownLeft,
    Check,
    CheckCircle2,
    Clock3,
    Eye,
    FileImage,
    Flag,
    MoreHorizontal,
    Search,
    ShieldCheck,
    X,
    XCircle,
} from "lucide-react";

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
    "Rejected",
    "Flagged",
] as const;

const currency = (amount: number) =>
    new Intl.NumberFormat("en-ZA", {
        style: "currency",
        currency: "ZAR",
        maximumFractionDigits: 2,
    }).format(amount);

function StatusBadge({ status }: { status: PaymentStatus }) {
    const className = status.toLowerCase().replaceAll(" ", "-");

    return (
        <span className={`payment-status payment-status-${className}`}>
            <span />
            {status}
        </span>
    );
}

export default function Payments() {
    const [payments, setPayments] = useState(initialPayments);
    const [activeFilter, setActiveFilter] =
        useState<(typeof filters)[number]>("All payments");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(
        null
    );
    const [rejectionReason, setRejectionReason] = useState("");
    const [showRejectForm, setShowRejectForm] = useState(false);
    const [showProof, setShowProof] = useState(false);
    const [notice, setNotice] = useState("");

    const selectedPayment =
        payments.find((payment) => payment.id === selectedPaymentId) ?? null;

    const filteredPayments = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        return payments.filter((payment) => {
            const matchesFilter =
                activeFilter === "All payments" ||
                payment.status === activeFilter;

            const matchesSearch =
                !query ||
                [
                    payment.reference,
                    payment.orderReference,
                    payment.customer,
                    payment.email,
                    payment.transactionReference,
                ]
                    .join(" ")
                    .toLowerCase()
                    .includes(query);

            return matchesFilter && matchesSearch;
        });
    }, [payments, activeFilter, searchTerm]);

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
                    <button
                        onClick={() => setNotice("")}
                        aria-label="Dismiss notification"
                    >
                        <X size={16} />
                    </button>
                </div>
            )}

            <div className="payment-metrics">
                {metrics.map((metric) => {
                    const Icon = metric.icon;

                    return (
                        <div className="payment-metric-card" key={metric.label}>
                            <div className="payment-metric-top">
                                <span>{metric.label}</span>
                                <span className={`payment-metric-icon ${metric.tone}`}>
                                    <Icon size={18} />
                                </span>
                            </div>
                            <strong>{metric.value}</strong>
                            <small>{currency(metric.amount)} submitted</small>
                        </div>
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
                    <span className="payments-record-count">
                        {filteredPayments.length} records
                    </span>
                </div>

                <div className="payments-toolbar">
                    <div className="payments-tabs" role="tablist">
                        {filters.map((filter) => (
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
                                {filter === "Awaiting review" && (
                                    <span>
                                        {
                                            payments.filter(
                                                (payment) =>
                                                    payment.status ===
                                                    "Awaiting review"
                                            ).length
                                        }
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    <label className="payments-search">
                        <Search size={17} />
                        <input
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                            placeholder="Search payments..."
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm("")}
                                aria-label="Clear search"
                            >
                                <X size={15} />
                            </button>
                        )}
                    </label>
                </div>

                <div className="payments-table-wrap">
                    <table className="payments-table">
                        <thead>
                            <tr>
                                <th>Payment / order</th>
                                <th>Customer</th>
                                <th>Submitted</th>
                                <th>Amount submitted</th>
                                <th>Method</th>
                                <th>Status</th>
                                <th />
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
                                        key={payment.id}
                                        onClick={() =>
                                            setSelectedPaymentId(payment.id)
                                        }
                                    >
                                        <td>
                                            <strong>{payment.reference}</strong>
                                            <small>{payment.orderReference}</small>
                                        </td>
                                        <td>
                                            <strong>{payment.customer}</strong>
                                            <small>{payment.email}</small>
                                        </td>
                                        <td>
                                            <span>{payment.submittedAt}</span>
                                        </td>
                                        <td>
                                            <strong>
                                                {currency(payment.amountSubmitted)}
                                            </strong>
                                            {outstanding > 0 && (
                                                <small className="payment-outstanding">
                                                    {currency(outstanding)} outstanding
                                                </small>
                                            )}
                                        </td>
                                        <td>
                                            <span>{payment.method}</span>
                                        </td>
                                        <td>
                                            <StatusBadge status={payment.status} />
                                        </td>
                                        <td>
                                            <button
                                                className="payment-row-action"
                                                aria-label={`Review ${payment.reference}`}
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    setSelectedPaymentId(payment.id);
                                                }}
                                            >
                                                <MoreHorizontal size={19} />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

                    {filteredPayments.length === 0 && (
                        <div className="payments-empty">
                            <Search size={25} />
                            <strong>No payments found</strong>
                            <span>
                                Try changing your filters or search term.
                            </span>
                        </div>
                    )}
                </div>
            </section>

            {selectedPayment && (
                <div
                    className="payment-drawer-backdrop"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) closeDrawer();
                    }}
                >
                    <aside
                        className="payment-drawer"
                        role="dialog"
                        aria-modal="true"
                        aria-label={`Review payment ${selectedPayment.reference}`}
                    >
                        <div className="payment-drawer-header">
                            <div>
                                <span className="payments-eyebrow">
                                    PAYMENT REVIEW
                                </span>
                                <h2>{selectedPayment.reference}</h2>
                                <span className="payment-drawer-order">
                                    Order {selectedPayment.orderReference}
                                </span>
                            </div>
                            <button
                                className="payment-drawer-close"
                                onClick={closeDrawer}
                                aria-label="Close payment details"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="payment-drawer-body">
                            <div className="payment-drawer-status">
                                <StatusBadge status={selectedPayment.status} />
                                <span>Submitted {selectedPayment.submittedAt}</span>
                            </div>

                            <section className="payment-detail-section">
                                <div className="payment-section-heading">
                                    <h3>Proof of payment</h3>
                                    <button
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
                                        <small>Customer-submitted attachment · Demo preview</small>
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
                                        <div className="proof-preview-disclaimer">
                                            Illustrative preview only. This is
                                            not a bank-verified receipt.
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

                            <section className="payment-detail-section">
                                <h3>Transaction details</h3>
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
                                    <label htmlFor="payment-rejection-reason">
                                        Reason for rejection
                                    </label>
                                    <textarea
                                        id="payment-rejection-reason"
                                        value={rejectionReason}
                                        onChange={(event) =>
                                            setRejectionReason(event.target.value)
                                        }
                                        placeholder="Explain what needs to be corrected..."
                                        rows={3}
                                    />
                                    <small>
                                        This reason will be included in the
                                        payment review history.
                                    </small>
                                </section>
                            )}
                        </div>

                        <div className="payment-drawer-footer">
                            {showRejectForm ? (
                                <>
                                    <button
                                        className="payment-button secondary"
                                        onClick={() => {
                                            setShowRejectForm(false);
                                            setRejectionReason("");
                                        }}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        className="payment-button danger"
                                        disabled={!rejectionReason.trim()}
                                        onClick={rejectPayment}
                                    >
                                        <XCircle size={16} />
                                        Confirm rejection
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        className="payment-button secondary"
                                        onClick={flagPayment}
                                        disabled={
                                            selectedPayment.status === "Flagged"
                                        }
                                    >
                                        <Flag size={16} />
                                        Flag
                                    </button>
                                    <button
                                        className="payment-button reject"
                                        onClick={() => setShowRejectForm(true)}
                                        disabled={
                                            selectedPayment.status === "Rejected" ||
                                            selectedPayment.status === "Verified"
                                        }
                                    >
                                        <XCircle size={16} />
                                        Reject
                                    </button>
                                    <button
                                        className="payment-button primary"
                                        onClick={verifyPayment}
                                        disabled={
                                            selectedPayment.status === "Verified"
                                        }
                                    >
                                        <Check size={16} />
                                        Verify payment
                                    </button>
                                </>
                            )}
                        </div>
                    </aside>
                </div>
            )}
        </div>
    );
}
