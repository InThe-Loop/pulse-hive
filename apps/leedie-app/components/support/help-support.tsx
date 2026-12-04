"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
    Search,
    MessageCircle,
    BookOpen,
    ShoppingBag,
    CreditCard,
    Users,
    ChevronDown,
    Send,
    CheckCircle2,
    LifeBuoy,
} from "lucide-react";



import { SearchField } from "@/components/ui";

const helpTopics = [
    {
        category: "Getting started",
        icon: BookOpen,
        questions: [
            {
                question: "How do I get started with leedie?",
                answer: "Start by setting up your workspace details, adding your products and inviting your team. Once your WhatsApp Business connection is configured, you can manage customer conversations and sales from your Inbox.",
            },
            {
                question: "What is a workspace?",
                answer: "A workspace represents your business inside leedie. It keeps your products, customers, conversations, team and sales activity organised in one place.",
            },
        ],
    },
    {
        category: "Inbox & conversations",
        icon: MessageCircle,
        questions: [
            {
                question: "Can I manage WhatsApp conversations in leedie?",
                answer: "leedie is designed to bring customer conversations into one workspace. WhatsApp connectivity will be configured when the messaging integration is enabled for your account.",
            },
            {
                question: "Can team members reply to customers?",
                answer: "Team access and roles are managed from Settings. The available actions depend on the permissions assigned to each team member.",
            },
        ],
    },
    {
        category: "Sales & payments",
        icon: ShoppingBag,
        questions: [
            {
                question: "What is the difference between a request and an order?",
                answer: "A request captures a customer's intention to buy and tracks the process before an order is confirmed. Once the required checks are complete, the request can be converted into an order.",
            },
            {
                question: "Does uploading proof of payment automatically confirm payment?",
                answer: "No. Proof of payment is evidence for review, not confirmation that funds have cleared. Always verify the funds against your bank account before marking a payment as verified.",
            },
        ],
    },
    {
        category: "Workspace & team",
        icon: Users,
        questions: [
            {
                question: "How do I invite a team member?",
                answer: "Open Settings and go to the Team section. You can invite team members and manage their workspace roles there.",
            },
            {
                question: "Can I manage more than one business?",
                answer: "leedie is designed around workspaces. You can switch between workspaces from the workspace selector when more than one workspace is available to your account.",
            },
        ],
    },
    {
        category: "Billing",
        icon: CreditCard,
        questions: [
            {
                question: "Where can I manage my plan?",
                answer: "Open Settings and select the Billing section to view the plan and billing information available for your workspace.",
            },
        ],
    },
];

export default function HelpSupport() {
    const [searchTerm, setSearchTerm] = useState("");
    const [expandedQuestion, setExpandedQuestion] = useState<string | null>(
        helpTopics[0].questions[0].question
    );
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const filteredTopics = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        if (!query) {
            return helpTopics;
        }

        return helpTopics
            .map((topic) => ({
                ...topic,
                questions: topic.questions.filter((item) =>
                    `${item.question} ${item.answer} ${topic.category}`
                        .toLowerCase()
                        .includes(query)
                ),
            }))
            .filter((topic) => topic.questions.length > 0);
    }, [searchTerm]);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!subject.trim() || !message.trim()) {
            return;
        }

        setSubmitted(true);
        setSubject("");
        setMessage("");
    };

    return (
        <div className="help-page">
            <section className="help-hero">
                <div className="help-hero-content">
                    <span className="help-eyebrow">
                        <LifeBuoy size={14} />
                        leedie SUPPORT
                    </span>
                    <h1>How can we help?</h1>
                    <p>
                        Find answers, learn how things work, and get help
                        when you need it.
                    </p>

                    <SearchField
                        value={searchTerm}
                        onChange={setSearchTerm}
                        placeholder="Search for answers..."
                        aria-label="Search for answers"
                        size="large"
                        clearable={false}
                        containerStyle={{ width: "min(100%, 460px)", marginTop: 22 }}
                    />
                </div>

                <div className="help-hero-decoration">
                    <div className="help-decoration-circle help-circle-one" />
                    <div className="help-decoration-circle help-circle-two" />
                    <span>+</span>
                </div>
            </section>

            <div className="help-content-grid">
                <section className="help-knowledge">
                    <div className="help-section-heading">
                        <div>
                            <span className="help-eyebrow">KNOWLEDGE BASE</span>
                            <h2>Browse help topics</h2>
                        </div>
                        <span className="help-topic-count">
                            {filteredTopics.reduce(
                                (total, topic) =>
                                    total + topic.questions.length,
                                0
                            )}{" "}
                            articles
                        </span>
                    </div>

                    {filteredTopics.length > 0 ? (
                        <div className="help-topic-list">
                            {filteredTopics.map((topic) => {
                                const Icon = topic.icon;

                                return (
                                    <div
                                        className="help-topic-card"
                                        key={topic.category}
                                    >
                                        <div className="help-topic-heading">
                                            <span className="help-topic-icon">
                                                <Icon size={18} />
                                            </span>
                                            <h3>{topic.category}</h3>
                                        </div>

                                        <div className="help-faq-list">
                                            {topic.questions.map((item) => {
                                                const isOpen =
                                                    expandedQuestion ===
                                                    item.question;

                                                return (
                                                    <div
                                                        className={`help-faq ${
                                                            isOpen
                                                                ? "help-faq-open"
                                                                : ""
                                                        }`}
                                                        key={item.question}
                                                    >
                                                        <button
                                                            className="help-faq-question"
                                                            onClick={() =>
                                                                setExpandedQuestion(
                                                                    isOpen
                                                                        ? null
                                                                        : item.question
                                                                )
                                                            }
                                                        >
                                                            <span>
                                                                {item.question}
                                                            </span>
                                                            <ChevronDown
                                                                size={17}
                                                            />
                                                        </button>

                                                        {isOpen && (
                                                            <p className="help-faq-answer">
                                                                {item.answer}
                                                            </p>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="help-no-results">
                            <Search size={24} />
                            <strong>No matching articles</strong>
                            <span>
                                Try a different search or contact our support
                                team.
                            </span>
                        </div>
                    )}
                </section>

                <aside className="help-contact-column">
                    <div className="help-contact-card">
                        <div className="help-contact-icon">
                            <MessageCircle size={20} />
                        </div>
                        <h3>Still need a hand?</h3>
                        <p>
                            Send us a message and tell us what you need help
                            with.
                        </p>

                        <form
                            className="help-contact-form"
                            onSubmit={handleSubmit}
                        >
                            <label htmlFor="support-subject">Subject</label>
                            <input
                                id="support-subject"
                                value={subject}
                                onChange={(event) => {
                                    setSubject(event.target.value);
                                    setSubmitted(false);
                                }}
                                placeholder="What do you need help with?"
                                required
                            />

                            <label htmlFor="support-message">Message</label>
                            <textarea
                                id="support-message"
                                value={message}
                                onChange={(event) => {
                                    setMessage(event.target.value);
                                    setSubmitted(false);
                                }}
                                placeholder="Give us a little more detail..."
                                rows={5}
                                required
                            />

                            <button
                                className="help-submit-button"
                                type="submit"
                            >
                                Send message
                                <Send size={15} />
                            </button>

                            {submitted && (
                                <div className="help-submit-success">
                                    <CheckCircle2 size={16} />
                                    Message saved.
                                </div>
                            )}
                        </form>
                    </div>

                    <div className="help-resource-card">
                        <span className="help-resource-icon">
                            <BookOpen size={18} />
                        </span>
                        <div>
                            <strong>Getting started</strong>
                            <p>
                                New to leedie? Explore the help topics to get
                                familiar with your workspace.
                            </p>
                        </div>
                    </div>
                </aside>
            </div>

            <div className="help-footer">
                <span>Need a little more help?</span>
                <span>We&apos;re building a better way to do business.</span>
            </div>
        </div>
    );
}
