"use client";

import {
    useRef,
    useMemo,
    useState,
    useEffect,
    type FormEvent,
    type ChangeEvent,
} from "react";
import { createPortal } from "react-dom";

import {
    X,
    Plus,
    Send,
    Phone,
    Check,
    Clock3,
    PhoneCall,
    PhoneOff,
    Mic,
    MicOff,
    Volume2,
    VolumeX,
    Grid3X3,
    Sparkles,
    UserRound,
    Paperclip,
    ArrowLeft,
    ArrowRight,
    CheckCheck,
    ShoppingBag,
    MessageCircle,
    MoreHorizontal,
    Image as ImageIcon,
} from "lucide-react";

import {
    Avatar,
    Button,
    FormField,
    IconButton,
    SideDrawer,
    EmptyState,
    StatusBadge,
    SearchField,
} from "@/components/ui";

import "./inbox.css";

type MessageAttachment = {
    id: string;
    name: string;
    type: string;
    size: number;
};

type Message = {
    id: string;
    text: string;
    time: string;
    direction: "inbound" | "outbound";
    status?: "sent" | "delivered" | "read";
    attachments?: MessageAttachment[];
};

type Conversation = {
    id: string;
    name: string;
    time: string;
    phone: string;
    unread: number;
    preview: string;
    initials: string;
    tone: "peach" | "purple" | "yellow" | "green" | "blue";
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
        tone: "peach",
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
        tone: "purple",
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
        tone: "yellow",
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
        tone: "green",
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
        tone: "blue",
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

function getStatusTone(status: Conversation["status"]) {
    switch (status) {
        case "Awaiting payment":
            return "pending" as const;
        case "Payment review":
            return "review" as const;
        case "New":
            return "new" as const;
        default:
            return "active" as const;
    }
}

function formatFileSize(size: number) {
    if (size < 1024) {
        return `${size} B`;
    }

    if (size < 1024 * 1024) {
        return `${(size / 1024).toFixed(1)} KB`;
    }

    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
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
    const [openMenu, setOpenMenu] = useState<"conversations" | "message" | null>(null);
    const [actionNotice, setActionNotice] = useState("");
    const [callPreviewOpen, setCallPreviewOpen] = useState(false);
    const [callStatus, setCallStatus] = useState<"connecting" | "connected">("connecting");
    const [callDuration, setCallDuration] = useState(0);
    const [callMuted, setCallMuted] = useState(false);
    const [callSpeaker, setCallSpeaker] = useState(false);
    const [callKeypadOpen, setCallKeypadOpen] = useState(false);
    const [callDigits, setCallDigits] = useState("");
    const [pendingAttachments, setPendingAttachments] = useState<MessageAttachment[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const imageInputRef = useRef<HTMLInputElement>(null);
    const conversationMenuRef = useRef<HTMLDivElement>(null);
    const messageMenuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!callPreviewOpen || callStatus !== "connecting") {
            return;
        }

        const timeout = window.setTimeout(() => setCallStatus("connected"), 1800);
        return () => window.clearTimeout(timeout);
    }, [callPreviewOpen, callStatus]);

    useEffect(() => {
        if (!callPreviewOpen || callStatus !== "connected") {
            return;
        }

        const interval = window.setInterval(() => {
            setCallDuration((current) => current + 1);
        }, 1000);

        return () => window.clearInterval(interval);
    }, [callPreviewOpen, callStatus]);

    useEffect(() => {
        if (!openMenu) {
            return;
        }

        function handlePointerDown(event: PointerEvent) {
            const target = event.target;

            if (!(target instanceof Node)) {
                return;
            }

            if (
                !conversationMenuRef.current?.contains(target) &&
                !messageMenuRef.current?.contains(target)
            ) {
                setOpenMenu(null);
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setOpenMenu(null);
            }
        }

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [openMenu]);

    useEffect(() => {
        if (!actionNotice) {
            return;
        }

        const timeout = window.setTimeout(() => setActionNotice(""), 4200);
        return () => window.clearTimeout(timeout);
    }, [actionNotice]);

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
        setPendingAttachments([]);
        setCallPreviewOpen(false);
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
            tone: "purple",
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

        if ((!message && pendingAttachments.length === 0) || !selectedConversation) {
            return;
        }

        const newMessage: Message = {
            id: `local-${Date.now()}`,
            text: message,
            attachments: pendingAttachments,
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
                          preview: message || (pendingAttachments.length === 1 ? pendingAttachments[0].name : `${pendingAttachments.length} attachments`),
                          time: "Now",
                          messages: [...conversation.messages, newMessage],
                      }
                    : conversation
            )
        );

        setDraft("");
        setPendingAttachments([]);
    }

    function handleQuickReply(reply: string) {
        setDraft(reply);
        setShowQuickReplies(false);
    }

    function markAllAsRead() {
        setConversations((current) =>
            current.map((conversation) => ({ ...conversation, unread: 0 }))
        );
        setOpenMenu(null);
        setActionNotice("All conversations have been marked as read.");
    }

    function markSelectedAsUnread() {
        setConversations((current) =>
            current.map((conversation) =>
                conversation.id === selectedId
                    ? { ...conversation, unread: Math.max(1, conversation.unread) }
                    : conversation
            )
        );
        setOpenMenu(null);
        setActionNotice(`${selectedConversation?.name ?? "Conversation"} marked as unread.`);
    }

    async function copySelectedPhoneNumber() {
        if (!selectedConversation) {
            return;
        }

        try {
            await navigator.clipboard.writeText(selectedConversation.phone);
            setActionNotice(`${selectedConversation.phone} copied to clipboard.`);
        } catch {
            setActionNotice("Clipboard access is unavailable in this browser.");
        }

        setOpenMenu(null);
    }

    function showCallPreview() {
        if (!selectedConversation) {
            return;
        }

        setOpenMenu(null);
        setCallStatus("connecting");
        setCallDuration(0);
        setCallMuted(false);
        setCallSpeaker(false);
        setCallKeypadOpen(false);
        setCallDigits("");
        setCallPreviewOpen(true);
    }

    function endCall() {
        setCallPreviewOpen(false);
        setCallKeypadOpen(false);
    }

    function formatCallDuration(totalSeconds: number) {
        const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
        const seconds = (totalSeconds % 60).toString().padStart(2, "0");
        return `${minutes}:${seconds}`;
    }

    function handleAttachmentSelection(event: ChangeEvent<HTMLInputElement>) {
        const files = Array.from(event.target.files ?? []);

        if (files.length > 0) {
            const attachments = files.map((file) => ({
                id: `attachment-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                name: file.name,
                type: file.type || "application/octet-stream",
                size: file.size,
            }));

            setPendingAttachments((current) => [...current, ...attachments]);
            setActionNotice(`${files.length} attachment${files.length === 1 ? "" : "s"} added. Send your message to include ${files.length === 1 ? "it" : "them"}.`);
        }

        event.target.value = "";
    }

    function removePendingAttachment(attachmentId: string) {
        setPendingAttachments((current) => current.filter((item) => item.id !== attachmentId));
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

                <Button
                    variant="accent"
                    mobileIconOnly
                    aria-label="New conversation"
                    icon={<Plus size={17} />}
                    onClick={openNewConversation}
                >
                    New conversation
                </Button>
            </div>

            {actionNotice && (
                <div className="inbox-action-notice" role="status" aria-live="polite">
                    <span>{actionNotice}</span>
                    <button type="button" onClick={() => setActionNotice("")} aria-label="Dismiss notification">
                        <X size={14} />
                    </button>
                </div>
            )}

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
                        <div className="inbox-menu-wrapper" ref={conversationMenuRef}>
                            <IconButton
                                aria-label="More conversation options"
                                aria-expanded={openMenu === "conversations"}
                                aria-haspopup="menu"
                                onClick={() => setOpenMenu((current) => current === "conversations" ? null : "conversations")}
                            >
                                <MoreHorizontal size={19} />
                            </IconButton>
                            {openMenu === "conversations" && (
                                <div className="inbox-action-menu" role="menu">
                                    <button type="button" role="menuitem" onClick={markAllAsRead}>
                                        Mark all as read
                                    </button>
                                    <button
                                        type="button"
                                        role="menuitem"
                                        onClick={() => {
                                            setFilter("Unread");
                                            setOpenMenu(null);
                                        }}
                                    >
                                        Show unread conversations
                                    </button>
                                    <button
                                        type="button"
                                        role="menuitem"
                                        onClick={() => {
                                            setFilter("All");
                                            setSearch("");
                                            setOpenMenu(null);
                                        }}
                                    >
                                        Clear search and filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <SearchField
                        value={search}
                        onChange={setSearch}
                        placeholder="Search conversations"
                        aria-label="Search conversations"
                        size="medium"
                        tone="neutral"
                        iconSize={16}
                        containerStyle={{ margin: "0 15px 13px", width: "auto" }}
                    />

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
                            <EmptyState
                                className="inbox-empty-list"
                                icon={<MessageCircle size={24} />}
                                title="No conversations found"
                                description="Try another search or filter."
                            />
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
                                    <Avatar
                                        initials={conversation.initials}
                                        tone={conversation.tone}
                                    />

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
                                            <StatusBadge
                                                label={conversation.status}
                                                variant="dot"
                                                tone={getStatusTone(conversation.status)}
                                            />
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
                            <IconButton
                                className="mobile-back-button"
                                aria-label="Back to conversations"
                                onClick={() => setMobileView("conversations")}
                            >
                                <ArrowLeft size={19} />
                            </IconButton>
                            <Avatar
                                initials={selectedConversation.initials}
                                tone={selectedConversation.tone}
                            />
                            <div>
                                <strong>{selectedConversation.name}</strong>
                                <span>
                                    <span className="online-dot" />
                                    WhatsApp · {selectedConversation.phone}
                                </span>
                            </div>
                        </div>

                        <div className="message-header-actions">
                            <IconButton aria-label="Call customer" onClick={showCallPreview}>
                                <Phone size={18} />
                            </IconButton>
                            <IconButton
                                aria-label="View customer details"
                                onClick={handleCustomerDetailsClick}
                            >
                                <UserRound size={18} />
                            </IconButton>
                            <div className="inbox-menu-wrapper" ref={messageMenuRef}>
                                <IconButton
                                    aria-label="More message options"
                                    aria-expanded={openMenu === "message"}
                                    aria-haspopup="menu"
                                    onClick={() => setOpenMenu((current) => current === "message" ? null : "message")}
                                >
                                    <MoreHorizontal size={19} />
                                </IconButton>
                                {openMenu === "message" && (
                                    <div className="inbox-action-menu inbox-action-menu-right" role="menu">
                                        <button type="button" role="menuitem" onClick={markSelectedAsUnread}>
                                            Mark as unread
                                        </button>
                                        <button type="button" role="menuitem" onClick={copySelectedPhoneNumber}>
                                            Copy phone number
                                        </button>
                                        <button
                                            type="button"
                                            role="menuitem"
                                            onClick={() => {
                                                handleCustomerDetailsClick();
                                                setOpenMenu(null);
                                            }}
                                        >
                                            View customer details
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </header>

                    {callPreviewOpen && selectedConversation && createPortal(
                        <div
                            className="call-screen-backdrop"
                            role="presentation"
                            onMouseDown={(event) => {
                                if (event.target === event.currentTarget) endCall();
                            }}
                        >
                            <section
                                className="call-screen"
                                role="dialog"
                                aria-modal="true"
                                aria-label={`Call with ${selectedConversation.name}`}
                            >
                                <header className="call-screen-header">
                                    <span>leedie call</span>
                                    <IconButton aria-label="Close call" onClick={endCall}>
                                        <X size={18} />
                                    </IconButton>
                                </header>

                                <div className="call-screen-contact">
                                    <Avatar
                                        initials={selectedConversation.initials}
                                        tone={selectedConversation.tone}
                                        size="profile"
                                    />
                                    <h2>{selectedConversation.name}</h2>
                                    <span>{selectedConversation.phone}</span>
                                    <div className={`call-screen-status ${callStatus}`} aria-live="polite">
                                        {callStatus === "connecting" ? (
                                            <><span className="call-status-pulse" /> Calling...</>
                                        ) : (
                                            <><span className="call-status-connected" /> {formatCallDuration(callDuration)}</>
                                        )}
                                    </div>
                                </div>

                                {callKeypadOpen && (
                                    <div className="call-keypad" aria-label="Dial pad">
                                        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((digit) => (
                                            <button key={digit} type="button" onClick={() => setCallDigits((current) => current + digit)}>
                                                {digit}
                                            </button>
                                        ))}
                                        <span className="call-keypad-digits">{callDigits}</span>
                                    </div>
                                )}

                                <div className="call-screen-controls">
                                    <button type="button" className={callMuted ? "active" : ""} onClick={() => setCallMuted((current) => !current)} aria-pressed={callMuted}>
                                        {callMuted ? <MicOff size={20} /> : <Mic size={20} />}
                                        <span>{callMuted ? "Unmute" : "Mute"}</span>
                                    </button>
                                    <button type="button" className={callSpeaker ? "active" : ""} onClick={() => setCallSpeaker((current) => !current)} aria-pressed={callSpeaker}>
                                        {callSpeaker ? <Volume2 size={20} /> : <VolumeX size={20} />}
                                        <span>Speaker</span>
                                    </button>
                                    <button type="button" className={callKeypadOpen ? "active" : ""} onClick={() => setCallKeypadOpen((current) => !current)} aria-pressed={callKeypadOpen}>
                                        <Grid3X3 size={20} />
                                        <span>Keypad</span>
                                    </button>
                                </div>

                                <button type="button" className="call-screen-end" onClick={endCall} aria-label="End call">
                                    <PhoneOff size={21} />
                                </button>
                                <span className="call-screen-end-label">End call</span>
                            </section>
                        </div>,
                        document.body,
                    )}

                    <div className="message-thread">
                        <div className="thread-date">
                            <span>Today</span>
                        </div>

                        <div className="thread-intro">
                            <Avatar
                                initials={selectedConversation.initials}
                                tone={selectedConversation.tone}
                                size="large"
                            />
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
                                        {message.text && <p>{message.text}</p>}
                                        {message.attachments && message.attachments.length > 0 && (
                                            <div className="message-attachments">
                                                {message.attachments.map((attachment) => (
                                                    <div className="message-attachment" key={attachment.id}>
                                                        {attachment.type.startsWith("image/") ? <ImageIcon size={16} /> : <Paperclip size={16} />}
                                                        <span>
                                                            <strong>{attachment.name}</strong>
                                                            <small>{formatFileSize(attachment.size)}</small>
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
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

                        {pendingAttachments.length > 0 && (
                            <div className="pending-attachments" aria-label="Attachments ready to send">
                                {pendingAttachments.map((attachment) => (
                                    <div className="pending-attachment" key={attachment.id}>
                                        {attachment.type.startsWith("image/") ? <ImageIcon size={14} /> : <Paperclip size={14} />}
                                        <span>{attachment.name}</span>
                                        <button type="button" onClick={() => removePendingAttachment(attachment.id)} aria-label={`Remove ${attachment.name}`}>
                                            <X size={13} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        <input
                            ref={fileInputRef}
                            className="composer-hidden-input"
                            type="file"
                            multiple
                            onChange={handleAttachmentSelection}
                            aria-label="Choose files to attach"
                        />
                        <input
                            ref={imageInputRef}
                            className="composer-hidden-input"
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleAttachmentSelection}
                            aria-label="Choose images to attach"
                        />

                        <div className="composer-input">
                            <button
                                type="button"
                                className="composer-attachment"
                                aria-label="Attach file"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <Paperclip size={19} />
                            </button>
                            <button
                                type="button"
                                className="composer-attachment"
                                aria-label="Attach image"
                                onClick={() => imageInputRef.current?.click()}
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
                                disabled={!draft.trim() && pendingAttachments.length === 0}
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
                            <IconButton
                                className="mobile-details-back-button"
                                onClick={() => setMobileView("chat")}
                                aria-label="Back to conversation"
                            >
                                <ArrowLeft size={19} />
                            </IconButton>
                            <h2>Customer details</h2>
                            <IconButton
                                className="customer-panel-close"
                                onClick={closeCustomerDetails}
                                aria-label="Close customer details"
                            >
                                <X size={17} />
                            </IconButton>
                        </div>

                        <div className="customer-profile">
                            <Avatar
                                initials={selectedConversation.initials}
                                tone={selectedConversation.tone}
                                size="profile"
                            />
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
                                    <StatusBadge label="Awaiting payment" variant="pill" tone="pending" />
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

            <SideDrawer
                open={showNewConversation}
                onClose={closeNewConversation}
                eyebrow="CUSTOMER RELATIONSHIPS"
                title="New conversation"
                description="Start a conversation by adding a customer."
                footer={
                    <div>
                        <Button
                            variant="secondary"
                            onClick={closeNewConversation}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            form="new-conversation-form"
                            icon={<Plus size={16} />}
                        >
                            Create conversation
                        </Button>
                    </div>
                }
            >
                <form
                    id="new-conversation-form"
                    onSubmit={createConversation}
                >
                    <div className="ui-form-stack">
                        <FormField label="Customer name">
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
                        </FormField>

                        <FormField label="WhatsApp number">
                            <input
                                type="tel"
                                value={newContactPhone}
                                onChange={(event) =>
                                    setNewContactPhone(event.target.value)
                                }
                                placeholder="e.g. +27 82 123 4567"
                                required
                            />
                        </FormField>

                        <FormField label="Opening message" optional>
                            <textarea
                                value={newOpeningMessage}
                                onChange={(event) =>
                                    setNewOpeningMessage(event.target.value)
                                }
                                placeholder="Write a message to start the conversation..."
                                rows={4}
                            />
                        </FormField>
                    </div>
                </form>
            </SideDrawer>
        </div>
    );
}
