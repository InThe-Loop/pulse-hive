"use client";

import { useEffect, useState } from "react";
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Check,
    ChevronDown,
    CircleCheck,
    Camera,
    MessageCircle,
    Package,
    ShoppingBag,
    Sparkles,
    TrendingUp,
    Users,
    Zap,
    Menu,
    X
} from "lucide-react";
import Link from "next/link";

const features = [
    {
        number: "01",
        icon: MessageCircle,
        title: "Every conversation, in one place.",
        description:
            "Bring customer conversations together and stop losing sales in a sea of messages.",
        color: "orange"
    },
    {
        number: "02",
        icon: Sparkles,
        title: "A little help from AI.",
        description:
            "Get assistance with replies, customer requests, product questions and the next best action.",
        color: "violet"
    },
    {
        number: "03",
        icon: ShoppingBag,
        title: "Turn interest into sales.",
        description:
            "Keep track of customer requests, payment evidence and the journey from enquiry to order.",
        color: "coral"
    },
    {
        number: "04",
        icon: TrendingUp,
        title: "Know how your business is doing.",
        description:
            "Understand your customers, sales activity and performance without juggling spreadsheets.",
        color: "yellow"
    }
];

const steps = [
    {
        number: "01",
        title: "Connect",
        description:
            "Bring your social-commerce conversations into a workspace built around your business."
    },
    {
        number: "02",
        title: "Chat",
        description:
            "Understand enquiries, manage customers and get help handling the busywork."
    },
    {
        number: "03",
        title: "Sell",
        description:
            "Move requests through payment review and fulfilment, with a clear view of what's happening."
    }
];

const faqs = [
    {
        question: "What is leedie?",
        answer:
            "leedie is a commerce workspace for businesses that sell through conversations. It helps you organise enquiries, customers, products, sales and fulfilment in one place."
    },
    {
        question: "Who is leedie for?",
        answer:
            "leedie is designed for social-media-first businesses, independent sellers, resellers, creators and growing brands that take orders through channels like WhatsApp and social media."
    },
    {
        question: "Do my customers need a leedie account?",
        answer:
            "No. Your customers can continue chatting with your business through the channels they already use. leedie is the workspace your team uses to manage the business behind those conversations."
    },
    {
        question: "Does leedie automatically approve payment screenshots?",
        answer:
            "No. Payment evidence can be organised for review, but a screenshot is not proof that money has reached your account. Your business remains in control of payment verification."
    },
    {
        question: "Can I use leedie on my phone?",
        answer:
            "leedie is being designed with a mobile-first experience, so you can manage your business from the devices you already use."
    }
];

function Logo({ light = false }: { light?: boolean }) {
    return (
        <Link
            href="#home"
            className={`brand ${light ? "brand-light" : ""}`}
            aria-label="leedie home"
        >
            <span className="brand-symbol">+</span>
            <span>leedie</span>
        </Link>
    );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
    return <span className="eyebrow">{children}</span>;
}

function openSupportChat() {
    window.dispatchEvent(new Event("leedie:open-support-chat"));
}

export default function Home() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        if (!mobileMenuOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMobileMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [mobileMenuOpen]);

    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <main>
            <header className="site-header">
                <div className="nav-shell">
                    <Logo />

                    <nav className="desktop-nav" aria-label="Main navigation">
                        <Link href="#features">What you get</Link>
                        <Link href="#how-it-works">How it works</Link>
                        <Link href="#pricing">Pricing</Link>
                        <Link href="#faq">FAQs</Link>
                    </nav>

                    <div className="nav-actions">
                        <Link
                            className="login-link"
                            href="http://localhost:3001/login"
                        >
                            Log in
                        </Link>
                        <Link
                            className="button button-dark nav-cta"
                            href="#get-started"
                        >
                            Get started <ArrowUpRight size={16} />
                        </Link>
                    </div>

                    <button
                        className="mobile-menu-toggle"
                        type="button"
                        aria-label={
                            mobileMenuOpen
                                ? "Close navigation menu"
                                : "Open navigation menu"
                        }
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setMobileMenuOpen((open) => !open)}
                    >
                        {mobileMenuOpen ? (
                            <X size={22} />
                        ) : (
                            <Menu size={22} />
                        )}
                    </button>
                </div>

                <nav
                    id="mobile-navigation"
                    className={`mobile-nav ${
                        mobileMenuOpen ? "mobile-nav-open" : ""
                    }`}
                    aria-label="Mobile navigation"
                    aria-hidden={!mobileMenuOpen}
                >
                    <div className="mobile-nav-links">
                        <a href="#features" onClick={closeMobileMenu}>
                            What you get
                        </a>
                        <a href="#how-it-works" onClick={closeMobileMenu}>
                            How it works
                        </a>
                        <a href="#pricing" onClick={closeMobileMenu}>
                            Pricing
                        </a>
                        <a href="#faq" onClick={closeMobileMenu}>
                            FAQs
                        </a>
                    </div>

                    <div className="mobile-nav-actions">
                        <a
                            className="mobile-nav-login"
                            href="http://localhost:3001/login"
                            onClick={closeMobileMenu}
                        >
                            Log in
                        </a>
                        <a
                            className="mobile-nav-cta"
                            href="http://localhost:3001/register"
                            onClick={closeMobileMenu}
                        >
                            Get started <ArrowUpRight size={16} />
                        </a>
                    </div>
                </nav>
            </header>

            <section className="hero" id="home">
                <div className="hero-glow hero-glow-one" />
                <div className="hero-glow hero-glow-two" />

                <div className="hero-inner">
                    <div className="hero-copy">
                        <div className="announcement">
                            <span className="announcement-dot" />
                            Meet your new commerce workspace
                            <ArrowRight size={14} />
                        </div>

                        <h1>
                            From hello
                            <br />
                            to <span className="gradient-text">sold.</span>
                        </h1>

                        <p className="hero-description">
                            Your customers are already chatting.
                            <br className="desktop-break" />
                            Let&apos;s make those conversations count.
                        </p>

                        <p className="hero-support">
                            leedie brings your conversations, customers,
                            products and sales together — so you can spend
                            less time keeping up and more time growing.
                        </p>

                        <div className="hero-actions" id="get-started">
                            <a
                                className="button button-primary"
                                href="http://localhost:3001/register"
                            >
                                Start growing <ArrowUpRight size={18} />
                            </a>
                            <a className="text-link" href="#how-it-works">
                                See how it works <ArrowDown size={16} />
                            </a>
                        </div>

                        <div className="hero-proof">
                            <div className="proof-icon">
                                <Zap size={17} />
                            </div>
                            <span>
                                Less admin. Better conversations. More room to grow.
                            </span>
                        </div>
                    </div>

                    <div
                        className="hero-visual"
                        aria-label="leedie workspace preview"
                    >
                        <div className="visual-orbit orbit-one" />
                        <div className="visual-orbit orbit-two" />

                        <div className="floating-note note-top">
                            <span className="note-icon note-orange">
                                <MessageCircle size={17} />
                            </span>
                            <span>
                                <strong>New enquiry</strong>
                                <small>Ready for a reply</small>
                            </span>
                            <span className="note-dot" />
                        </div>

                        <div className="dashboard-preview">
                            <div className="preview-topbar">
                                <Logo />
                                <div className="preview-avatar">G</div>
                            </div>

                            <div className="preview-content">
                                <div className="preview-heading">
                                    <div>
                                        <span className="preview-muted">
                                            MONDAY, YOUR WAY
                                        </span>
                                        <h3>Good morning, Glo.</h3>
                                        <p>
                                            Here&apos;s what&apos;s happening today.
                                        </p>
                                    </div>
                                    <div className="preview-sparkle">
                                        <Sparkles size={18} />
                                    </div>
                                </div>

                                <div className="preview-stats">
                                    <div className="stat-card">
                                        <span>New enquiries</span>
                                        <strong>24</strong>
                                        <small className="stat-positive">
                                            <TrendingUp size={12} /> Today
                                        </small>
                                    </div>
                                    <div className="stat-card">
                                        <span>Open requests</span>
                                        <strong>12</strong>
                                        <small>Need attention</small>
                                    </div>
                                </div>

                                <div className="preview-section-heading">
                                    <strong>Recent activity</strong>
                                    <span>View all</span>
                                </div>

                                <div className="activity-row">
                                    <div className="activity-avatar activity-pink">
                                        T
                                    </div>
                                    <div className="activity-details">
                                        <strong>Thandi M.</strong>
                                        <span>
                                            Asked about the skincare set
                                        </span>
                                    </div>
                                    <span className="activity-time">2m</span>
                                </div>

                                <div className="activity-row">
                                    <div className="activity-avatar activity-purple">
                                        L
                                    </div>
                                    <div className="activity-details">
                                        <strong>Lerato K.</strong>
                                        <span>Sent payment evidence</span>
                                    </div>
                                    <span className="activity-time">18m</span>
                                </div>

                                <div className="activity-row">
                                    <div className="activity-avatar activity-yellow">
                                        A
                                    </div>
                                    <div className="activity-details">
                                        <strong>Amu P.</strong>
                                        <span>New product enquiry</span>
                                    </div>
                                    <span className="activity-time">32m</span>
                                </div>
                            </div>
                        </div>

                        <div className="floating-note note-bottom">
                            <span className="note-icon note-violet">
                                <CircleCheck size={18} />
                            </span>
                            <span>
                                <strong>One less thing to juggle.</strong>
                                <small>Your business, in sync.</small>
                            </span>
                        </div>

                        <div className="visual-decoration decoration-star">
                            ✳
                        </div>
                        <div className="visual-decoration decoration-plus">
                            +
                        </div>
                    </div>
                </div>

                <div className="hero-bottom">
                    <span>MADE FOR THE WAY YOU SELL</span>
                    <div className="hero-bottom-line" />
                    <span>CHAT. SELL. REPEAT.</span>
                </div>
            </section>

            <section className="intro-section section-pad">
                <div
                    className="section-container intro-grid"
                    style={{ maxWidth: "var(--content-width)" }}
                >
                    <div>
                        <SectionEyebrow>
                            THE WAY BUSINESS HAPPENS NOW
                        </SectionEyebrow>
                        <h2>
                            Your business is
                            <br />
                            happening in the{" "}
                            <span className="text-orange">chat.</span>
                        </h2>
                    </div>
                    <div className="intro-copy">
                        <p>
                            A customer asks a question on Instagram. Another
                            sends a WhatsApp. Someone wants to order, someone
                            needs to pay, and someone else is waiting for an update.
                        </p>
                        <p>
                            Somewhere between all those conversations, the
                            business gets harder to manage than it needs to be.
                        </p>
                        <strong>
                            leedie brings the moving parts together.
                        </strong>
                    </div>
                </div>
            </section>

            <section className="features-section section-pad" id="features">
                <div
                    className="section-container"
                    style={{ maxWidth: "var(--content-width)" }}
                >
                    <div className="section-heading">
                        <div>
                            <SectionEyebrow>
                                ONE WORKSPACE. MORE POSSIBILITIES.
                            </SectionEyebrow>
                            <h2>
                                Everything connected.
                                <br />
                                <span className="text-muted">
                                    Nothing slipping through.
                                </span>
                            </h2>
                        </div>
                        <p>
                            The tools to manage the work behind every
                            conversation — without making business feel like work.
                        </p>
                    </div>

                    <div className="feature-grid">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <article
                                    className={`feature-card feature-${feature.color}`}
                                    key={feature.number}
                                >
                                    <div className="feature-card-top">
                                        <span className="feature-number">
                                            {feature.number}
                                        </span>
                                        <div className="feature-icon">
                                            <Icon
                                                size={23}
                                                strokeWidth={1.8}
                                            />
                                        </div>
                                    </div>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.description}</p>
                                    <span className="feature-arrow">
                                        <ArrowUpRight size={18} />
                                    </span>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="ai-section section-pad">
                <div
                    className="section-container ai-panel"
                    style={{ maxWidth: "var(--content-width)" }}
                >
                    <div className="ai-copy">
                        <SectionEyebrow>
                            YOUR SIDEKICK, NOT YOUR BOSS
                        </SectionEyebrow>
                        <h2>
                            Smart help.
                            <br />
                            <span className="ai-gradient">
                                Human decisions.
                            </span>
                        </h2>
                        <p>
                            Let AI take some of the busywork off your plate.
                            Get help understanding enquiries, preparing replies
                            and spotting what needs attention — while you stay
                            in control of your customer relationships.
                        </p>
                        <a
                            className="button button-dark"
                            href="#how-it-works"
                        >
                            Discover the difference{" "}
                            <ArrowUpRight size={17} />
                        </a>
                    </div>

                    <div className="ai-visual">
                        <div className="ai-orb">
                            <div className="ai-orb-inner">
                                <Sparkles size={38} />
                            </div>
                        </div>
                        <div className="ai-chip chip-one">
                            <MessageCircle size={15} />
                            Understand conversations
                        </div>
                        <div className="ai-chip chip-two">
                            <Sparkles size={15} />
                            Suggest helpful replies
                        </div>
                        <div className="ai-chip chip-three">
                            <CircleCheck size={15} />
                            Keep you in control
                        </div>
                        <span className="ai-star ai-star-one">✳</span>
                        <span className="ai-star ai-star-two">✦</span>
                    </div>
                </div>
            </section>

            <section
                className="how-section section-pad"
                id="how-it-works"
            >
                <div
                    className="section-container"
                    style={{ maxWidth: "var(--content-width)" }}
                >
                    <div className="center-heading">
                        <SectionEyebrow>
                            NO COMPLICATED PLAYBOOK
                        </SectionEyebrow>
                        <h2>
                            Three steps.
                            <br />
                            <span className="text-orange">
                                A better way to sell.
                            </span>
                        </h2>
                        <p>
                            Keep the conversations personal. Let leedie help
                            with everything happening behind them.
                        </p>
                    </div>

                    <div className="steps-grid">
                        {steps.map((step, index) => (
                            <article className="step-card" key={step.number}>
                                <div className="step-top">
                                    <span>{step.number}</span>
                                    {index !== 2 && <ArrowRight size={21} />}
                                </div>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="business-section section-pad">
                <div
                    className="section-container business-panel"
                    style={{ maxWidth: "var(--content-width)" }}
                >
                    <div className="business-art">
                        <div className="business-circle circle-back" />
                        <div className="business-circle circle-front">
                            <ShoppingBag
                                size={76}
                                strokeWidth={1.2}
                            />
                        </div>
                        <div className="business-sticker sticker-one">
                            <Package size={19} />
                        </div>
                        <div className="business-sticker sticker-two">
                            <Users size={19} />
                        </div>
                        <div className="business-sticker sticker-three">
                            <Camera size={20} />
                        </div>
                    </div>

                    <div className="business-copy">
                        <SectionEyebrow>
                            BUILT AROUND YOUR BUSINESS
                        </SectionEyebrow>
                        <h2>
                            You bring the
                            <br />
                            <span className="text-orange">good stuff.</span>
                        </h2>
                        <p>
                            Your products. Your people. Your personality.
                            leedie gives you a clearer way to manage the
                            business without changing what makes it yours.
                        </p>
                        <a className="text-link" href="#get-started">
                            Make room to grow <ArrowUpRight size={17} />
                        </a>
                    </div>
                </div>
            </section>

            <section
                className="pricing-section section-pad"
                id="pricing"
            >
                <div
                    className="section-container pricing-panel"
                    style={{ maxWidth: "var(--content-width)" }}
                >
                    <div className="pricing-copy">
                        <SectionEyebrow>ROOM TO GROW</SectionEyebrow>
                        <h2>
                            Your next chapter
                            <br />
                            starts with a{" "}
                            <span className="text-orange">hello.</span>
                        </h2>
                        <p>
                            We&apos;re shaping leedie around the needs of
                            growing social-commerce businesses. Get in touch
                            to follow the journey and find out when access opens.
                        </p>
                        <button
                            className="button button-primary"
                            type="button"
                            onClick={openSupportChat}
                        >
                            Talk to us <ArrowUpRight size={17} />
                        </button>
                    </div>

                    <div className="pricing-side">
                        <div className="pricing-side-icon">
                            <Sparkles size={26} />
                        </div>
                        <h3>Built to grow with you.</h3>
                        <p>
                            A simpler way to bring your conversations and
                            commerce together — with room for what comes next.
                        </p>
                        <ul>
                            <li>
                                <Check size={16} /> A workspace for your business
                            </li>
                            <li>
                                <Check size={16} /> Tools that work together
                            </li>
                            <li>
                                <Check size={16} /> AI assistance when you need it
                            </li>
                            <li>
                                <Check size={16} /> You stay in control
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="faq-section section-pad" id="faq">
                <div
                    className="section-container faq-grid"
                    style={{ maxWidth: "var(--content-width)" }}
                >
                    <div className="faq-intro">
                        <SectionEyebrow>GOOD QUESTION</SectionEyebrow>
                        <h2>
                            A few things
                            <br />
                            you might be
                            <br />
                            <span className="text-orange">
                                wondering.
                            </span>
                        </h2>
                        <p>
                            Still curious? We&apos;re only a message away.
                        </p>
                        <button
                            className="button button-primary"
                            type="button"
                            onClick={openSupportChat}
                            style={{
                                marginTop: "24px",
                                minHeight: "48px"
                            }}
                        >
                            Ask us anything <ArrowUpRight size={17} />
                        </button>
                    </div>

                    <div className="faq-list">
                        {faqs.map((faq) => (
                            <details
                                className="faq-item"
                                key={faq.question}
                            >
                                <summary>
                                    {faq.question}
                                    <span className="faq-chevron">
                                        <ChevronDown size={18} />
                                    </span>
                                </summary>
                                <p>{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="final-cta">
                <div className="final-cta-glow" />
                <div className="final-cta-content">
                    <span className="final-plus">+</span>
                    <SectionEyebrow>
                        YOUR BUSINESS. YOUR MOMENT.
                    </SectionEyebrow>
                    <h2>
                        Ready to make
                        <br />
                        more happen?
                    </h2>
                    <p>
                        More clarity. More connection.
                        <br />
                        More room to grow.
                    </p>
                    <a
                        className="button button-white"
                        href="http://localhost:3001/register"
                    >
                        Let&apos;s get started <ArrowUpRight size={18} />
                    </a>
                    <span className="final-tagline">
                        CHAT. SELL. REPEAT.
                    </span>
                </div>
            </section>

            <footer className="site-footer">
                <div
                    className="footer-main"
                    style={{ maxWidth: "var(--content-width)" }}
                >
                    <div className="footer-brand">
                        <Logo />
                        <p>
                            From hello to sold.
                            <br />
                            A better way to run your social-commerce business.
                        </p>
                    </div>

                    <div className="footer-column">
                        <strong>Explore</strong>
                        <a href="#features">What you get</a>
                        <a href="#how-it-works">How it works</a>
                        <a href="#pricing">Pricing</a>
                        <a href="#faq">FAQs</a>
                    </div>

                    <div className="footer-column">
                        <strong>Get in touch</strong>
                        <a href="http://localhost:3001/login">
                            Log in
                        </a>
                        <a href="http://localhost:3001/register">
                            Get started
                        </a>
                    </div>

                    <div
                        className="footer-chat-anchor"
                        aria-hidden="true"
                    />
                </div>

                <div
                    className="footer-bottom"
                    style={{ maxWidth: "var(--content-width)" }}
                >
                    <span>
                        © {new Date().getFullYear()} leedie. All rights reserved.
                    </span>
                    <div>
                        <a href="/privacy">Privacy</a>
                        <a href="/terms">Terms</a>
                    </div>
                    <span>
                        Made for the way you sell.{" "}
                        <span className="footer-heart">♥</span>
                    </span>
                </div>
            </footer>
        </main>
    );
}
