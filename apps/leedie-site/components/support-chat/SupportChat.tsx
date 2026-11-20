"use client";

import type { CSSProperties, FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import {
    ArrowUp,
    Check,
    ChevronDown,
    MessageCircle,
    Minus,
    Sparkles,
    X
} from "lucide-react";
import styles from "./SupportChat.module.css";

type Message = {
    id: number;
    role: "assistant" | "user";
    content: string;
    time: string;
};

const suggestions = [
    "What is leedie?",
    "How do I get started?",
    "Can I connect WhatsApp?"
];

function getTime() {
    return new Intl.DateTimeFormat("en-ZA", {
        hour: "2-digit",
        minute: "2-digit"
    }).format(new Date());
}

function getResponse(message: string) {
    const text = message.toLowerCase();

    if (
        text.includes("what is leedie") ||
        text.includes("about leedie") ||
        text.includes("what do you do")
    ) {
        return "leedie brings your social-commerce business together in one simple workspace. Manage customer conversations, products, orders and sales without jumping between different tools.";
    }

    if (
        text.includes("get started") ||
        text.includes("sign up") ||
        text.includes("register") ||
        text.includes("start")
    ) {
        return "Getting started is easy! Visit our registration page, create your account and follow the setup steps. You can start exploring your leedie workspace from there.";
    }

    if (
        text.includes("whatsapp") ||
        text.includes("connect") ||
        text.includes("integration")
    ) {
        return "WhatsApp is at the heart of social commerce. Connecting your conversations is an important part of the leedie experience. What would you like to know about using WhatsApp with your business?";
    }

    if (
        text.includes("price") ||
        text.includes("pricing") ||
        text.includes("cost") ||
        text.includes("plan")
    ) {
        return "We're shaping leedie around the needs of growing social-commerce businesses. Tell me a little about your business and what you're looking for, and I'll help point you in the right direction.";
    }

    if (
        text.includes("order") ||
        text.includes("payment") ||
        text.includes("customer") ||
        text.includes("product")
    ) {
        return "leedie helps bring your products, customers, orders and sales into one workspace. What would you like to know more about?";
    }

    if (
        text.includes("human") ||
        text.includes("person") ||
        text.includes("support") ||
        text.includes("help")
    ) {
        return "Of course! Tell me a little more about what you need help with. I'll do my best to point you in the right direction.";
    }

    return "Thanks for reaching out! I'm still learning the ins and outs of leedie, so I don't want to give you the wrong information. Tell me a little more about what you're trying to do and I'll do my best to help.";
}

export default function SupportChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [footerOffset, setFooterOffset] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            role: "assistant",
            content:
                "Hey there! 👋 Welcome to leedie. What can I help you with today?",
            time: getTime()
        }
    ]);

    const messageEndRef = useRef<HTMLDivElement>(null);
    const widgetRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const responseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
        null
    );

    useEffect(() => {
        const openChat = () => {
            setIsOpen(true);
            setIsMinimized(false);
        };

        window.addEventListener("leedie:open-support-chat", openChat);

        return () => {
            window.removeEventListener("leedie:open-support-chat", openChat);
        };
    }, []);

    // Keep the widget's existing scroll transition, but use its footer slot as the destination.
    useEffect(() => {
        const footer = document.querySelector<HTMLElement>(".site-footer");
        const anchor = document.querySelector<HTMLElement>(
            ".footer-chat-anchor"
        );

        if (!footer || !anchor) {
            return;
        }

        const updatePosition = () => {
            setIsMobile(window.matchMedia("(max-width: 600px)").matches);

            const anchorTop = anchor.getBoundingClientRect().top;
            const viewportHeight = window.innerHeight;
            const widgetHeight =
                widgetRef.current?.getBoundingClientRect().height ?? 0;
            const nextOffset = Math.max(
                0,
                viewportHeight - anchorTop - widgetHeight - 25
            );

            setFooterOffset(nextOffset);
        };

        updatePosition();

        window.addEventListener("scroll", updatePosition, {
            passive: true
        });
        window.addEventListener("resize", updatePosition);

        const observer = new ResizeObserver(updatePosition);
        observer.observe(footer);
        observer.observe(anchor);

        return () => {
            window.removeEventListener("scroll", updatePosition);
            window.removeEventListener("resize", updatePosition);
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        messageEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end"
        });
    }, [messages, isTyping, isOpen, isMinimized]);

    useEffect(() => {
        return () => {
            if (responseTimerRef.current) {
                clearTimeout(responseTimerRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (isOpen && !isMinimized) {
            const timer = setTimeout(() => inputRef.current?.focus(), 250);
            return () => clearTimeout(timer);
        }
    }, [isOpen, isMinimized]);

    function sendMessage(value: string) {
        const trimmedMessage = value.trim();

        if (!trimmedMessage || isTyping) {
            return;
        }

        setMessages((current) => [
            ...current,
            {
                id: Date.now(),
                role: "user",
                content: trimmedMessage,
                time: getTime()
            }
        ]);

        setInput("");
        setIsTyping(true);

        responseTimerRef.current = setTimeout(() => {
            setMessages((current) => [
                ...current,
                {
                    id: Date.now() + 1,
                    role: "assistant",
                    content: getResponse(trimmedMessage),
                    time: getTime()
                }
            ]);

            setIsTyping(false);
            responseTimerRef.current = null;
        }, 750);
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        sendMessage(input);
    }

    const widgetStyle = {
        bottom:
            isOpen && !isMinimized
                ? "20px"
                : isMobile && footerOffset > 0
                  ? "50px"
                  : `calc(25px + ${footerOffset}px)`
    };

    const launcherStyle: CSSProperties = {
        width: "56px",
        height: "56px",
        minHeight: "56px",
        justifyContent: "center",
        gap: 0,
        padding: 0,
        borderRadius: "50%",
        background: "#25242a",
        boxShadow: "0 8px 22px rgba(37, 36, 42, 0.22)"
    };

    const launcherIconStyle: CSSProperties = {
        width: "100%",
        height: "100%",
        borderRadius: "50%",
        background: "transparent"
    };

    const launcherMarkStyle: CSSProperties = {
        position: "relative" as const,
        display: "block",
        width: "28px",
        height: "28px",
        flexShrink: 0
    };

    const launcherPlusStyle: CSSProperties = {
        position: "absolute" as const,
        left: "0",
        bottom: "-2px",
        zIndex: 1,
        color: "transparent",
        background: "linear-gradient(110deg, #ff642d, #f04452 58%, #6557f5)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        fontFamily: "Nunito, sans-serif",
        fontSize: "25px",
        fontWeight: 900,
        lineHeight: 1
    };

    const launcherChatStyle: CSSProperties = {
        position: "absolute" as const,
        top: "0",
        right: "-1px",
        zIndex: 2,
        width: "16px",
        height: "16px",
        color: "#fff",
        strokeWidth: 2.5,
        transform: "translate(1px, -1px)"
    };

    return (
        <div ref={widgetRef} className={styles.widget} style={widgetStyle}>
            {isOpen && !isMinimized && (
                <section
                    className={styles.panel}
                    aria-label="leedie customer support chat"
                    aria-live="polite"
                    style={
                        isMobile
                            ? undefined
                            : { maxHeight: "calc(100dvh - 40px)" }
                    }
                >
                    <header className={styles.header}>
                        <div className={styles.headerIdentity}>
                            <div className={styles.avatar}>
                                <Sparkles size={19} />
                            </div>
                            <div className={styles.headerText}>
                                <strong>leedie assistant</strong>
                                <span>
                                    <span className={styles.onlineDot} />
                                    Here to help
                                </span>
                            </div>
                        </div>

                        <div className={styles.headerActions}>
                            <button
                                type="button"
                                className={styles.headerButton}
                                onClick={() => setIsMinimized(true)}
                                aria-label="Minimise chat"
                            >
                                <Minus size={18} />
                            </button>
                            <button
                                type="button"
                                className={styles.headerButton}
                                onClick={() => {
                                    setIsOpen(false);
                                    setIsMinimized(false);
                                }}
                                aria-label="Close chat"
                            >
                                <X size={19} />
                            </button>
                        </div>
                    </header>

                    <div className={styles.chatBody}>
                        <div className={styles.welcome}>
                            <span className={styles.welcomeEyebrow}>
                                YOUR leedie SUPPORT SPACE
                            </span>
                            <h2>Let's figure it out together.</h2>
                            <p>
                                Ask us anything. We're here to make things
                                easier.
                            </p>
                        </div>

                        <div className={styles.messages}>
                            {messages.map((message) => (
                                <div
                                    key={message.id}
                                    className={
                                        message.role === "user"
                                            ? styles.userMessageRow
                                            : styles.assistantMessageRow
                                    }
                                >
                                    {message.role === "assistant" && (
                                        <div className={styles.messageAvatar}>
                                            <Sparkles size={13} />
                                        </div>
                                    )}

                                    <div
                                        className={
                                            message.role === "user"
                                                ? styles.userMessage
                                                : styles.assistantMessage
                                        }
                                    >
                                        <p>{message.content}</p>
                                        <span className={styles.messageTime}>
                                            {message.time}
                                        </span>
                                    </div>
                                </div>
                            ))}

                            {isTyping && (
                                <div className={styles.assistantMessageRow}>
                                    <div className={styles.messageAvatar}>
                                        <Sparkles size={13} />
                                    </div>
                                    <div className={styles.typingBubble}>
                                        <span />
                                        <span />
                                        <span />
                                    </div>
                                </div>
                            )}
                            <div ref={messageEndRef} />
                        </div>

                        {messages.length === 1 && (
                            <div className={styles.suggestions}>
                                <span>NOT SURE WHERE TO START?</span>
                                {suggestions.map((suggestion) => (
                                    <button
                                        key={suggestion}
                                        type="button"
                                        onClick={() => sendMessage(suggestion)}
                                        disabled={isTyping}
                                    >
                                        {suggestion}
                                        <Check size={14} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className={styles.composerArea}>
                        <form
                            className={styles.composer}
                            onSubmit={handleSubmit}
                        >
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(event) =>
                                    setInput(event.target.value)
                                }
                                placeholder="Type your message..."
                                aria-label="Type your message"
                                autoComplete="off"
                                maxLength={1000}
                                disabled={isTyping}
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || isTyping}
                                aria-label="Send message"
                            >
                                <ArrowUp size={19} />
                            </button>
                        </form>
                        <div className={styles.composerFooter}>
                            <span>
                                <Sparkles size={11} />
                                A little help goes a long way.
                            </span>
                            <span className={styles.brandSignature}>
                                powered by leedie
                            </span>
                        </div>
                    </div>
                </section>
            )}

            {isOpen && isMinimized && (
                <button
                    type="button"
                    className={styles.minimized}
                    onClick={() => setIsMinimized(false)}
                >
                    <span className={styles.minimizedIcon}>
                        <MessageCircle size={18} />
                    </span>
                    <span>Chat with leedie</span>
                    <ChevronDown size={17} />
                </button>
            )}

            {!isOpen && (
                <button
                    type="button"
                    className={styles.launcher}
                    onClick={() => setIsOpen(true)}
                    aria-label="Open leedie customer support chat"
                    title="Need a hand? Let's chat"
                    style={launcherStyle}
                >
                    <span
                        className={styles.launcherIcon}
                        style={launcherIconStyle}
                    >
                        <span style={launcherMarkStyle} aria-hidden="true">
                            <span style={launcherPlusStyle}>+</span>
                            <MessageCircle
                                size={16}
                                style={launcherChatStyle}
                            />
                        </span>
                    </span>
                    <span className={styles.launcherPulse} aria-hidden="true" />
                </button>
            )}
        </div>
    );
}
