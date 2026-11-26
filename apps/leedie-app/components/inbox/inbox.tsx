"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    CheckCheck,
    Clock3,
    Image as ImageIcon,
    MessageCircle,
    MoreHorizontal,
    Paperclip,
    Phone,
    Plus,
    Search,
    Send,
    ShoppingBag,
    Sparkles,
    UserRound,
    X,
} from "lucide-react";

import "./inbox.css";

type Message = {
    id: string;
    text: string;
    time: string;
    direction: "inbound" | "outbound";
    status?: "sent" | "delivered" | "read";
};

type Conversation = {
    id: string;
    name: string;
    initials: string;
    color: string;
    phone: string;
    preview: string;
    time: string;
    unread: number;
    status: "New" | "Awaiting payment" | "Payment review" | "Active";
    channel: string;
    customerSince: string;
    orders: number;
    totalSpent: string;
    messages: Message[];
};

type MobileView = "conversations" | "chat" | "details";

const initialConversations: Conversation[] = [
    {
        id: "1",
        name: "Thandi Mokoena",
        initials: "TM",
        color: "inbox-avatar-peach",
        phone: "+27 82 456 7890",
        preview: "I'll take the glow renewal cream.",
        time: "10:42",
        unread: 2,
        status: "Awaiting payment",
        channel: "WhatsApp",
        customerSince: "Nov 2026",
        orders: 3,
        totalSpent: "R1,250.00",
        messages: [
            {
                id: "m1",
                text: "Hi! I'm interested in your skincare range. What would you recommend for dry skin?",
                time: "10:25",
                direction: "inbound",
            },
            {
                id: "m2",
                text: "Hey Thandi! 👋 I'd recommend starting with our Glow Renewal Cream. It's one of our favourites for daily hydration.",
                time: "10:28",
                direction: "outbound",
                status: "read",
            },
            {
                id: "m3",
                text: "That sounds perfect. How much is it?",
                time: "10:34",
                direction: "inbound",
            },
            {
                id: "m4",
                text: "It's R450.00. I can also help you arrange delivery.",
                time: "10:36",
                direction: "outbound",
                status: "read",
            },
            {
                id: "m5",
                text: "I'll take the glow renewal cream.",
                time: "10:42",
                direction: "inbound",
            },
        ],
    },
    {
        id: "2",
        name: "Sarah Nkosi",
        initials: "SN",
        color: "inbox-avatar-purple",
        phone: "+27 73 321 4567",
        preview: "I've sent the proof of payment.",
        time: "10:18",
        unread: 1,
        status: "Payment review",
        channel: "WhatsApp",
        customerSince: "Oct 2026",
        orders: 2,
        totalSpent: "R780.00",
        messages: [
            {
                id: "m6",
                text: "Good morning! I'd like to order the Vitamin C Serum.",
                time: "09:52",
                direction: "inbound",
            },
            {
                id: "m7",
                text: "Absolutely! The Vitamin C Serum is R320.00. Would you like me to reserve one for you?",
                time: "09:55",
                direction: "outbound",
                status: "read",
            },
            {
                id: "m8",
                text: "Yes please. I've made the EFT payment.",
                time: "10:12",
                direction: "inbound",
            },
            {
                id: "m9",
                text: "I've sent the proof of payment.",
                time: "10:18",
                direction: "inbound",
            },
        ],
    },
    {
        id: "3",
        name: "Lerato Phiri",
        initials: "LP",
        color: "inbox-avatar-yellow",
        phone: "+27 79 876 5432",
        preview: "Thank you so much!",
        time: "09:46",
        unread: 0,
        status: "Active",
        channel: "WhatsApp",
        customerSince: "Sep 2026",
        orders: 5,
        totalSpent: "R2,450.00",
        messages: [
            {
                id: "m10",
                text: "Hi, is my order on its way?",
                time: "09:32",
                direction: "inbound",
            },
            {
                id: "m11",
                text: "Hi Lerato! Your order has been dispatched. I'll share the tracking details shortly.",
                time: "09:40",
                direction: "outbound",
                status: "read",
            },
            {
                id: "m12",
                text: "Thank you so much!",
                time: "09:46",
                direction: "inbound",
            },
        ],
    },
    {
        id: "4",
        name: "Amanda Mthembu",
        initials: "AM",
        color: "inbox-avatar-green",
        phone: "+27 81 234 5678",
        preview: "Do you have the night cream in stock?",
        time: "Yesterday",
        unread: 0,
        status: "New",
        channel: "WhatsApp",
        customerSince: "Nov 2026",
        orders: 0,
        totalSpent: "R0.00",
        messages: [
            {
                id: "m13",
                text: "Hi there! Do you have the night cream in stock?",
                time: "Yesterday",
                direction: "inbound",
            },
        ],
    },
    {
        id: "5",
        name: "Naledi Dlamini",
        initials: "ND",
        color: "inbox-avatar-blue",
        phone: "+27 72 555 0198",
        preview: "Can I get the delivery options?",
        time: "Yesterday",
        unread: 0,
        status: "Active",
        channel: "WhatsApp",
        customerSince: "Aug 2026",
        orders: 1,
        totalSpent: "R650.00",
        messages: [
            {
                id: "m14",
                text: "Can I get the delivery options?",
                time: "Yesterday",
                direction: "inbound",
            },
        ],
    },
];

const quickReplies = [
    "Thanks for reaching out! How can I help?",
    "Here's our payment information.",
    "Your order is being prepared.",
];

const filters = ["All", "Unread", "Awaiting payment", "Payment review"];

function getStatusClass(status: Conversation["status"]) {
    switch (status) {
        case "Awaiting payment":
            return "request-status-pending";
        case "Payment review":
            return "request-status-review";
        case "New":
            return "request-status-new";
        default:
            return "request-status-active";
    }
}

function getInitials(name: string) {
    return name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");
}

export default function Inbox() {
    const [conversations, setConversations] = useState(initialConversations);
    const [selectedId, setSelectedId] = useState("1");
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");
    const [draft, setDraft] = useState("");
    const [showCustomerPanel, setShowCustomerPanel] = useState(true);
    const [showQuickReplies, setShowQuickReplies] = useState(false);
    const [mobileView, setMobileView] = useState<MobileView>("conversations");

    const [showNewConversation, setShowNewConversation] = useState(false);
    const [newContactName, setNewContactName] = useState("");
    const [newContactPhone, setNewContactPhone] = useState("");
    const [newOpeningMessage, setNewOpeningMessage] = useState("");

    useEffect(() => {
        if (!showNewConversation) {
            return;
        }

        const previousBodyOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setShowNewConversation(false);
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousBodyOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [showNewConversation]);

    const selectedConversation = conversations.find(
        (conversation) => conversation.id === selectedId
    );

    const filteredConversations = useMemo(() => {
        return conversations.filter((conversation) => {
            const matchesSearch =
                conversation.name.toLowerCase().includes(search.toLowerCase()) ||
                conversation.preview.toLowerCase().includes(search.toLowerCase());

            const matchesFilter =
                filter === "All" ||
                (filter === "Unread" && conversation.unread > 0) ||
                conversation.status === filter;

            return matchesSearch && matchesFilter;
        });
    }, [conversations, filter, search]);

    function selectConversation(conversation: Conversation) {
        setSelectedId(conversation.id);
        setDraft("");
        setMobileView("chat");
        setConversations((current) =>
            current.map((item) =>
                item.id === conversation.id ? { ...item, unread: 0 } : item
            )
        );
    }

    function handleCustomerDetailsClick() {
        if (window.matchMedia("(max-width: 620px)").matches) {
            setShowCustomerPanel(true);
            setMobileView("details");
            return;
        }

        setShowCustomerPanel((current) => !current);
    }

    function closeCustomerDetails() {
        if (window.matchMedia("(max-width: 620px)").matches) {
            setMobileView("chat");
            return;
        }

        setShowCustomerPanel(false);
    }

    function openNewConversation() {
        setNewContactName("");
        setNewContactPhone("");
        setNewOpeningMessage("");
        setShowNewConversation(true);
    }

    function closeNewConversation() {
        setShowNewConversation(false);
    }

    function createConversation(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const name = newContactName.trim();
        const phone = newContactPhone.trim();
        const openingMessage = newOpeningMessage.trim();

        if (!name || !phone) {
            return;
        }

        const now = new Date();
        const time = now.toLocaleTimeString("en-ZA", {
            hour: "2-digit",
            minute: "2-digit",
        });

        const newConversation: Conversation = {
            id: `local-${Date.now()}`,
            name,
            initials: getInitials(name),
            color: "inbox-avatar-purple",
            phone,
            preview: openingMessage || "New conversation started",
            time,
            unread: 0,
            status: "New",
            channel: "WhatsApp",
            customerSince: now.toLocaleDateString("en-ZA", {
                month: "short",
                year: "numeric",
            }),
            orders: 0,
            totalSpent: "R0.00",
            messages: openingMessage
                ? [
                      {
                          id: `local-message-${Date.now()}`,
                          text: openingMessage,
                          time,
                          direction: "outbound",
                          status: "sent",
                      },
                  ]
                : [],
        };

        setConversations((current) => [newConversation, ...current]);
        setSelectedId(newConversation.id);
        setFilter("All");
        setSearch("");
        setDraft("");
        setShowCustomerPanel(true);
        setMobileView("chat");
        closeNewConversation();
        setNewContactName("");
        setNewContactPhone("");
        setNewOpeningMessage("");
    }

    function sendMessage() {
        const message = draft.trim();

        if (!message || !selectedConversation) {
            return;
        }

        const newMessage: Message = {
            id: `local-${Date.now()}`,
            text: message,
            time: new Date().toLocaleTimeString("en-ZA", {
                hour: "2-digit",
                minute: "2-digit",
            }),
            direction: "outbound",
            status: "sent",
        };

        setConversations((current) =>
            current.map((conversation) =>
                conversation.id === selectedId
                    ? {
                          ...conversation,
                          preview: message,
                          time: "Now",
                          messages: [...conversation.messages, newMessage],
                      }
                    : conversation
            )
        );

        setDraft("");
    }

    function handleQuickReply(reply: string) {
        setDraft(reply);
        setShowQuickReplies(false);
    }

    if (!selectedConversation) {
        return null;
    }

    return (
        <div className="inbox-page">
            <div className="inbox-heading">
                <div>
                    <div className="eyebrow">CUSTOMER RELATIONSHIPS</div>
                    <h1>Inbox</h1>
                    <p>Every conversation is an opportunity.</p>
                </div>

                <button
                    className="inbox-new-message"
                    aria-label="New conversation"
                    onClick={openNewConversation}
                >
                    <Plus size={17} />
                    <span>New conversation</span>
                </button>
            </div>

            <div
                className={`inbox-workspace ${
                    !showCustomerPanel ? "inbox-workspace-details-hidden" : ""
                }`}
                data-mobile-view={mobileView}
            >
                <aside className="conversation-panel">
                    <div className="conversation-panel-heading">
                        <div>
                            <h2>Conversations</h2>
                            <span>{conversations.length} conversations</span>
                        </div>
                        <button
                            className="inbox-icon-button"
                            aria-label="More conversation options"
                        >
                            <MoreHorizontal size={19} />
                        </button>
                    </div>

                    <div className="conversation-search">
                        <Search size={16} />
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search conversations"
                            aria-label="Search conversations"
                        />
                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                aria-label="Clear search"
                            >
                                <X size={15} />
                            </button>
                        )}
                    </div>

                    <div className="conversation-filters">
                        {filters.map((item) => (
                            <button
                                key={item}
                                className={filter === item ? "filter-active" : ""}
                                onClick={() => setFilter(item)}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    <div className="conversation-list">
                        {filteredConversations.length === 0 ? (
                            <div className="inbox-empty-list">
                                <MessageCircle size={24} />
                                <strong>No conversations found</strong>
                                <span>Try another search or filter.</span>
                            </div>
                        ) : (
                            filteredConversations.map((conversation) => (
                                <button
                                    key={conversation.id}
                                    className={`conversation-item ${
                                        selectedId === conversation.id
                                            ? "conversation-item-active"
                                            : ""
                                    }`}
                                    onClick={() => selectConversation(conversation)}
                                >
                                    <div
                                        className={`inbox-avatar ${conversation.color}`}
                                    >
                                        {conversation.initials}
                                    </div>

                                    <div className="conversation-item-content">
                                        <div className="conversation-item-top">
                                            <strong>{conversation.name}</strong>
                                            <span>{conversation.time}</span>
                                        </div>
                                        <div className="conversation-item-bottom">
                                            <p>{conversation.preview}</p>
                                            {conversation.unread > 0 && (
                                                <span className="unread-count">
                                                    {conversation.unread}
                                                </span>
                                            )}
                                        </div>
                                        <div className="conversation-item-status">
                                            <span
                                                className={`status-dot ${getStatusClass(
                                                    conversation.status
                                                )}`}
                                            />
                                            {conversation.status}
                                        </div>
                                    </div>
                                </button>
                            ))
                        )}
                    </div>

                    <div className="conversation-panel-footer">
                        <span className="whatsapp-indicator" />
                        WhatsApp connection
                    </div>
                </aside>

                <section className="message-panel">
                    <header className="message-header">
                        <div className="message-contact">
                            <button
                                className="inbox-icon-button mobile-back-button"
                                aria-label="Back to conversations"
                                onClick={() => setMobileView("conversations")}
                            >
                                <ArrowLeft size={19} />
                            </button>
                            <div
                                className={`inbox-avatar ${selectedConversation.color}`}
                            >
                                {selectedConversation.initials}
                            </div>
                            <div>
                                <strong>{selectedConversation.name}</strong>
                                <span>
                                    <span className="online-dot" />
                                    WhatsApp · {selectedConversation.phone}
                                </span>
                            </div>
                        </div>

                        <div className="message-header-actions">
                            <button
                                className="inbox-icon-button"
                                aria-label="Call customer"
                            >
                                <Phone size={18} />
                            </button>
                            <button
                                className="inbox-icon-button"
                                aria-label="View customer details"
                                onClick={handleCustomerDetailsClick}
                            >
                                <UserRound size={18} />
                            </button>
                            <button
                                className="inbox-icon-button"
                                aria-label="More message options"
                            >
                                <MoreHorizontal size={19} />
                            </button>
                        </div>
                    </header>

                    <div className="message-thread">
                        <div className="thread-date">
                            <span>Today</span>
                        </div>

                        <div className="thread-intro">
                            <div
                                className={`inbox-avatar inbox-avatar-large ${selectedConversation.color}`}
                            >
                                {selectedConversation.initials}
                            </div>
                            <strong>{selectedConversation.name}</strong>
                            <span>
                                This conversation started on WhatsApp.
                            </span>
                        </div>

                        <div className="message-list">
                            {selectedConversation.messages.map((message) => (
                                <div
                                    key={message.id}
                                    className={`message-row ${
                                        message.direction === "outbound"
                                            ? "message-row-outbound"
                                            : ""
                                    }`}
                                >
                                    <div
                                        className={`message-bubble ${
                                            message.direction === "outbound"
                                                ? "message-bubble-outbound"
                                                : "message-bubble-inbound"
                                        }`}
                                    >
                                        <p>{message.text}</p>
                                        <span className="message-time">
                                            {message.time}
                                            {message.direction === "outbound" &&
                                                (message.status === "read" ? (
                                                    <CheckCheck size={14} />
                                                ) : (
                                                    <Check size={14} />
                                                ))}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="message-composer">
                        {showQuickReplies && (
                            <div className="quick-replies-popover">
                                <div className="quick-replies-heading">
                                    <strong>Quick replies</strong>
                                    <button
                                        onClick={() => setShowQuickReplies(false)}
                                        aria-label="Close quick replies"
                                    >
                                        <X size={15} />
                                    </button>
                                </div>
                                {quickReplies.map((reply) => (
                                    <button
                                        key={reply}
                                        onClick={() => handleQuickReply(reply)}
                                    >
                                        {reply}
                                        <ArrowRight size={14} />
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="composer-tools">
                            <button
                                className="composer-tool"
                                onClick={() =>
                                    setShowQuickReplies(!showQuickReplies)
                                }
                            >
                                <Sparkles size={16} />
                                Quick replies
                            </button>
                            <span>Replies are sent through WhatsApp</span>
                        </div>

                        <div className="composer-input">
                            <button
                                className="composer-attachment"
                                aria-label="Attach file"
                            >
                                <Paperclip size={19} />
                            </button>
                            <button
                                className="composer-attachment"
                                aria-label="Attach image"
                            >
                                <ImageIcon size={19} />
                            </button>
                            <textarea
                                value={draft}
                                onChange={(event) => setDraft(event.target.value)}
                                onKeyDown={(event) => {
                                    if (
                                        event.key === "Enter" &&
                                        !event.shiftKey
                                    ) {
                                        event.preventDefault();
                                        sendMessage();
                                    }
                                }}
                                placeholder="Write a message..."
                                rows={1}
                                aria-label="Write a message"
                            />
                            <button
                                className="send-message-button"
                                onClick={sendMessage}
                                disabled={!draft.trim()}
                                aria-label="Send message"
                            >
                                <Send size={17} />
                            </button>
                        </div>
                        <div className="composer-footnote">
                            <span>
                                <Sparkles size={12} />
                                AI assistance coming soon
                            </span>
                            <span>Enter to send · Shift + Enter for new line</span>
                        </div>
                    </div>
                </section>

                {showCustomerPanel && (
                    <aside className="customer-panel">
                        <div className="customer-panel-heading">
                            <button
                                className="inbox-icon-button mobile-details-back-button"
                                onClick={() => setMobileView("chat")}
                                aria-label="Back to conversation"
                            >
                                <ArrowLeft size={19} />
                            </button>
                            <h2>Customer details</h2>
                            <button
                                className="inbox-icon-button customer-panel-close"
                                onClick={closeCustomerDetails}
                                aria-label="Close customer details"
                            >
                                <X size={17} />
                            </button>
                        </div>

                        <div className="customer-profile">
                            <div
                                className={`inbox-avatar inbox-avatar-profile ${selectedConversation.color}`}
                            >
                                {selectedConversation.initials}
                            </div>
                            <strong>{selectedConversation.name}</strong>
                            <span>{selectedConversation.phone}</span>
                            <span className="customer-channel">
                                <MessageCircle size={13} />
                                WhatsApp customer
                            </span>
                        </div>

                        <div className="customer-stats">
                            <div>
                                <strong>{selectedConversation.orders}</strong>
                                <span>Orders</span>
                            </div>
                            <div>
                                <strong>{selectedConversation.totalSpent}</strong>
                                <span>Total spent</span>
                            </div>
                        </div>

                        <div className="customer-section">
                            <div className="customer-section-heading">
                                <h3>Active request</h3>
                                <span className="request-reference">#REQ-1042</span>
                            </div>

                            <div className="request-card">
                                <div className="request-card-top">
                                    <div className="request-product-icon">
                                        <ShoppingBag size={19} />
                                    </div>
                                    <div>
                                        <strong>Glow Renewal Cream</strong>
                                        <span>1 × R450.00</span>
                                    </div>
                                </div>

                                <div className="request-total">
                                    <span>Request total</span>
                                    <strong>R450.00</strong>
                                </div>

                                <div className="request-status-row">
                                    <span>Request status</span>
                                    <span className="request-status request-status-pending">
                                        Awaiting payment
                                    </span>
                                </div>

                                <div className="request-status-row">
                                    <span>Payment</span>
                                    <span className="payment-not-submitted">
                                        <Clock3 size={13} />
                                        Not submitted
                                    </span>
                                </div>

                                <button className="request-view-button">
                                    View request
                                    <ArrowRight size={15} />
                                </button>
                            </div>
                        </div>

                        <div className="customer-section">
                            <h3>Customer information</h3>
                            <div className="customer-info-row">
                                <span>Customer since</span>
                                <strong>{selectedConversation.customerSince}</strong>
                            </div>
                            <div className="customer-info-row">
                                <span>Channel</span>
                                <strong>WhatsApp</strong>
                            </div>
                            <div className="customer-info-row">
                                <span>Phone</span>
                                <strong>{selectedConversation.phone}</strong>
                            </div>
                        </div>

                        <div className="customer-section customer-activity">
                            <h3>Recent activity</h3>
                            <div className="customer-activity-item">
                                <span className="activity-marker activity-marker-purple" />
                                <div>
                                    <strong>Conversation started</strong>
                                    <span>Today · WhatsApp</span>
                                </div>
                            </div>
                            <div className="customer-activity-item">
                                <span className="activity-marker activity-marker-orange" />
                                <div>
                                    <strong>Request created</strong>
                                    <span>Today · R450.00</span>
                                </div>
                            </div>
                        </div>
                    </aside>
                )}
            </div>

            {showNewConversation &&
                typeof document !== "undefined" &&
                createPortal(
                    <div
                        className="new-conversation-backdrop"
                        onClick={(event) => {
                            if (event.target === event.currentTarget) {
                                closeNewConversation();
                            }
                        }}
                    >
                        <section
                            className="new-conversation-drawer"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="new-conversation-title"
                            aria-describedby="new-conversation-description"
                        >
                            <header className="new-conversation-heading">
                                <div>
                                    <span className="eyebrow">
                                        CUSTOMER RELATIONSHIPS
                                    </span>
                                    <h2 id="new-conversation-title">
                                        New conversation
                                    </h2>
                                    <p id="new-conversation-description">
                                        Start a conversation by adding a customer.
                                    </p>
                                </div>

                                <button
                                    className="inbox-icon-button"
                                    onClick={closeNewConversation}
                                    aria-label="Close new conversation"
                                    type="button"
                                >
                                    <X size={19} />
                                </button>
                            </header>

                            <form
                                className="new-conversation-form"
                                onSubmit={createConversation}
                            >
                                <div className="new-conversation-form-content">
                                    <label>
                                        <span>Customer name</span>
                                        <input
                                            autoFocus
                                            type="text"
                                            value={newContactName}
                                            onChange={(event) =>
                                                setNewContactName(event.target.value)
                                            }
                                            placeholder="e.g. Thandi Mokoena"
                                            required
                                        />
                                    </label>

                                    <label>
                                        <span>WhatsApp number</span>
                                        <input
                                            type="tel"
                                            value={newContactPhone}
                                            onChange={(event) =>
                                                setNewContactPhone(event.target.value)
                                            }
                                            placeholder="e.g. +27 82 123 4567"
                                            required
                                        />
                                    </label>

                                    <label>
                                        <span>
                                            Opening message
                                            <span className="new-conversation-optional">
                                                Optional
                                            </span>
                                        </span>
                                        <textarea
                                            value={newOpeningMessage}
                                            onChange={(event) =>
                                                setNewOpeningMessage(event.target.value)
                                            }
                                            placeholder="Write a message to start the conversation..."
                                            rows={4}
                                        />
                                    </label>

                                    <div className="new-conversation-form-note">
                                        <MessageCircle size={14} />
                                        This creates a local demo conversation only.
                                    </div>
                                </div>

                                <footer className="new-conversation-actions">
                                    <button
                                        type="button"
                                        className="new-conversation-cancel"
                                        onClick={closeNewConversation}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="new-conversation-submit"
                                    >
                                        <Plus size={16} />
                                        Create conversation
                                    </button>
                                </footer>
                            </form>
                        </section>
                    </div>,
                    document.body
                )}
        </div>
    );
}
