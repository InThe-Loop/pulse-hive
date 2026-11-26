"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import styles from "./legal-document.module.css";

type DocumentSection = {
    id: string;
    title: string;
    paragraphs?: string[];
    bullets?: string[];
};

type DocumentContent = {
    eyebrow: string;
    title: string;
    intro: string;
    updated: string;
    sections: DocumentSection[];
};

const privacyContent: DocumentContent = {
    eyebrow: "YOUR INFORMATION, WITH CARE",
    title: "Privacy policy",
    intro:
        "This policy explains how leedie handles personal information when you visit our website, use our services or interact with a business through a link or contact option provided by leedie.",
    updated: "20 November 2026",
    sections: [
        {
            id: "about-this-policy",
            title: "1. About this policy",
            paragraphs: [
                "leedie is a social-commerce platform that helps businesses present their offerings and connect with customers through social and messaging channels. WhatsApp is our first supported channel. We may support other channels as the service develops.",
                "This policy applies to information processed by leedie through our website, business workspace and related services. It does not replace the privacy policies of WhatsApp, Meta, Instagram or any other third-party platform you choose to use."
            ]
        },
        {
            id: "information-we-collect",
            title: "2. Information we collect",
            paragraphs: [
                "The information we process depends on how you use leedie. It may include:"
            ],
            bullets: [
                "Business account information, such as a business name, contact person, email address, telephone number and account credentials.",
                "Business profile and catalogue information that a business chooses to publish, such as its description, products, services, images, prices and social contact links.",
                "Enquiry or support information that you choose to send to us directly, including your name, contact details and the contents of your message.",
                "Technical information generated when you use our website or services, such as device and browser information, IP address, access logs, and basic diagnostic or security events, where collected.",
                "Information needed to maintain, secure and support the service."
            ]
        },
        {
            id: "information-we-do-not-receive",
            title: "3. Conversations on external platforms",
            paragraphs: [
                "When you select a WhatsApp or other social-platform contact link on leedie, you are redirected to that platform or to the relevant business profile. The conversation then takes place between you and the business on that external platform.",
                "A normal redirect does not give leedie access to the contents of your external conversation. We do not receive or store those messages merely because you used a link on our website. This may change only if a future feature clearly explains that it connects or processes messages, and we will update this policy before or when that feature is introduced.",
                "The external platform and the business you contact are responsible for their own handling of your conversation and personal information. Please review their privacy terms and consider what information you choose to share."
            ]
        },
        {
            id: "how-we-use-information",
            title: "4. How we use information",
            paragraphs: [
                "We use personal information only where reasonably necessary for purposes such as:"
            ],
            bullets: [
                "Creating and managing business accounts and profiles.",
                "Displaying business information and enabling customers to reach businesses through the contact channels they choose.",
                "Responding to enquiries sent directly to leedie and providing customer or technical support.",
                "Operating, maintaining, troubleshooting and improving the platform.",
                "Protecting the platform, users and businesses against fraud, misuse, unauthorised access and security incidents.",
                "Meeting legal obligations, enforcing our terms and resolving disputes."
            ]
        },
        {
            id: "lawful-processing",
            title: "5. Lawful processing",
            paragraphs: [
                "Where the Protection of Personal Information Act 4 of 2013 (POPIA) applies, we process personal information in accordance with its conditions for lawful processing. Depending on the context, this may include processing necessary to provide a requested service or perform an agreement, comply with a legal obligation, pursue a legitimate interest that does not override your rights, or act on valid consent.",
                "Where we rely on consent, you may withdraw it. Withdrawal does not affect processing that took place lawfully before the withdrawal."
            ]
        },
        {
            id: "sharing",
            title: "6. When information may be shared",
            paragraphs: [
                "We do not sell personal information. We may share information where necessary with the following parties:"
            ],
            bullets: [
                "Service providers that help us host, secure, maintain and support leedie. They may process information only for authorised service purposes.",
                "A business, where you intentionally submit information to that business through a leedie feature or choose to contact it through an external platform.",
                "Professional advisers, regulators, law-enforcement bodies or other parties where disclosure is required or permitted by law.",
                "A successor or transaction partner if leedie is involved in a restructuring, merger or transfer, subject to appropriate safeguards."
            ]
        },
        {
            id: "third-parties",
            title: "7. Third-party platforms and links",
            paragraphs: [
                "Leedie may contain links to WhatsApp, Instagram and other websites or services operated by third parties. Those services are not controlled by leedie. Their availability, security, privacy practices and terms are governed by their own providers.",
                "When you leave leedie, the third party may collect information directly from you or your device. We encourage you to review the applicable third-party privacy notices before continuing."
            ]
        },
        {
            id: "security-retention",
            title: "8. Security and retention",
            paragraphs: [
                "We take reasonable technical and organisational steps appropriate to the information we process to protect it against loss, unauthorised access, disclosure, alteration or destruction. No online service can guarantee absolute security.",
                "We retain personal information only for as long as reasonably necessary for the purpose for which it was collected, including operational, legal, accounting, security and dispute-resolution requirements. Retention periods depend on the type of information and the reason it is held. Information may be securely deleted, de-identified or archived when no longer required."
            ]
        },
        {
            id: "cross-border",
            title: "9. Processing outside South Africa",
            paragraphs: [
                "Some service providers or infrastructure may be located outside South Africa. Where personal information is transferred across borders, we take steps intended to ensure that the transfer is permitted under POPIA, including appropriate protections where required."
            ]
        },
        {
            id: "your-rights",
            title: "10. Your rights",
            paragraphs: [
                "Subject to applicable law, you may ask us to:",
                "To make a request, use the privacy contact details in the Contact section below. We may need to verify your identity before responding. You may also lodge a complaint with the Information Regulator of South Africa."
            ],
            bullets: [
                "Confirm whether we hold personal information about you and request access to it.",
                "Correct or update information that is inaccurate, incomplete or out of date.",
                "Delete or destroy information where we are legally permitted to do so.",
                "Object to certain processing or withdraw consent where consent is the basis for processing.",
                "Raise a complaint about how your personal information is handled."
            ]
        },
        {
            id: "children",
            title: "11. Children",
            paragraphs: [
                "leedie is intended for businesses and members of the public who are legally able to use the relevant services. We do not knowingly seek to collect personal information from children in circumstances where parental or competent-person consent is required by law. If you believe a child has provided personal information to us improperly, please contact us."
            ]
        },
        {
            id: "changes",
            title: "12. Changes to this policy",
            paragraphs: [
                "We may update this policy as the platform, our practices or applicable law changes. The latest version will be published on this page with an updated date. Material changes will be highlighted where reasonably appropriate."
            ]
        },
        {
            id: "contact",
            title: "13. Contact and complaints",
            paragraphs: [
                "For privacy questions, access or correction requests, or complaints, contact the leedie privacy team using the contact details below. These details must be completed by the leedie operator before this policy is published as a final legal notice.",
                "Privacy contact: [Insert monitored privacy email address]",
                "Responsible party / legal entity: [Insert full registered legal name]",
                "Information Officer: [Insert Information Officer contact details]",
                "Business address: [Insert physical or registered business address]",
                "You may also contact the Information Regulator of South Africa through its official website: https://inforegulator.org.za/."
            ]
        }
    ]
};

const termsContent: DocumentContent = {
    eyebrow: "A FEW THINGS TO KNOW",
    title: "Terms of service",
    intro:
        "These terms govern your access to and use of leedie. By using the website or services, you agree to these terms. If you use leedie for a business, you confirm that you are authorised to accept them on that business's behalf.",
    updated: "20 November 2026",
    sections: [
        {
            id: "about-leedie",
            title: "1. About leedie",
            paragraphs: [
                "leedie is a social-commerce platform designed to help businesses present information about their offerings and connect with customers through social and messaging channels. WhatsApp is currently our first supported channel. We may introduce additional channels or features over time.",
                "Unless a feature expressly says otherwise, leedie provides discovery, business information and connection tools. When a customer chooses a social contact option, the customer is redirected to the relevant third-party platform or business destination and the conversation takes place outside leedie."
            ]
        },
        {
            id: "eligibility-accounts",
            title: "2. Eligibility and business accounts",
            paragraphs: [
                "You must provide accurate information when creating or maintaining an account and keep your login credentials secure. You are responsible for activity carried out through your account and must tell us promptly if you suspect unauthorised access.",
                "If you create or manage a business profile, you confirm that you have authority to represent that business and to publish the information, branding, images and contact details you provide.",
                "You must keep your business information current, including product or service descriptions, pricing, availability and contact details."
            ]
        },
        {
            id: "business-responsibilities",
            title: "3. Business responsibilities",
            paragraphs: [
                "Each business is responsible for its own products, services, advertising, claims, pricing, stock, customer communications and commercial decisions. A business must:"
            ],
            bullets: [
                "Provide truthful, accurate and lawful business and product information.",
                "Comply with applicable consumer-protection, advertising, privacy, tax and other legal requirements.",
                "Respond to customers professionally and handle enquiries, orders, payments, delivery, refunds, returns, warranties and complaints directly.",
                "Obtain any permissions needed to use customer information, images, trademarks and other content.",
                "Avoid misleading, unsafe, discriminatory, fraudulent, infringing or otherwise unlawful activity."
            ]
        },
        {
            id: "customer-interactions",
            title: "4. Customer interactions and external platforms",
            paragraphs: [
                "When a customer selects a WhatsApp or other social contact link, the customer leaves leedie and interacts with the business through the selected third-party service. The business and customer are responsible for their communications and any agreement they make with each other.",
                "The terms, privacy policy, availability and functionality of WhatsApp and other third-party platforms are controlled by their respective providers. We do not control those services and are not responsible for their operation, interruptions, account restrictions or changes.",
                "leedie does not become a party to a sale, service agreement or other transaction simply because a customer discovered or contacted a business through the platform."
            ]
        },
        {
            id: "orders-payments",
            title: "5. Orders, payments and fulfilment",
            paragraphs: [
                "Unless a specific leedie feature expressly provides otherwise, orders, payment arrangements, payment verification, delivery, fulfilment, returns, refunds and after-sales support are handled directly between the customer and the relevant business.",
                "leedie does not, through a simple social-platform redirect, receive or hold customer payments, act as the seller of a business's products, verify a payment made to a business, or undertake delivery or fulfilment. Customers should confirm all material details directly with the business before paying or placing an order.",
                "A business remains responsible for complying with applicable consumer-protection laws and for honouring the commitments it makes to customers."
            ]
        },
        {
            id: "acceptable-use",
            title: "6. Acceptable use",
            paragraphs: [
                "You may not use leedie to:"
            ],
            bullets: [
                "Break the law, infringe another person's rights or facilitate fraud.",
                "Publish false, misleading, harmful, defamatory, discriminatory or deceptive content.",
                "Upload malware, attempt unauthorised access, interfere with platform security or disrupt the service.",
                "Harvest personal information, send unsolicited communications or misuse contact details.",
                "Impersonate another person or business, or publish content without the necessary rights or permissions.",
                "Circumvent technical restrictions or use the service in a way that could damage leedie, its users or third parties."
            ]
        },
        {
            id: "content-ip",
            title: "7. Content and intellectual property",
            paragraphs: [
                "You retain ownership of content you submit, subject to the rights needed to operate the service. You grant leedie a limited, non-exclusive, worldwide, royalty-free licence to host, reproduce, display, format and distribute that content only as reasonably necessary to provide, maintain and promote the features you choose to use.",
                "You confirm that you have the rights and permissions required to submit the content and grant this licence. You remain responsible for the content you publish.",
                "The leedie name, branding, software, design and platform materials are owned by or licensed to the leedie operator and may not be copied, modified or used commercially without permission, except as allowed by law."
            ]
        },
        {
            id: "availability-changes",
            title: "8. Availability and changes",
            paragraphs: [
                "We aim to keep leedie available and useful, but we do not guarantee uninterrupted, error-free or continuous access. The service may be changed, suspended or discontinued for maintenance, security, legal, operational or product reasons.",
                "Features and supported social channels may change as the platform develops. We will take reasonable steps to communicate material changes where appropriate."
            ]
        },
        {
            id: "suspension",
            title: "9. Suspension and termination",
            paragraphs: [
                "We may restrict, suspend or terminate access where reasonably necessary to protect users, businesses or the platform, comply with law, investigate suspected misuse, address security risks or enforce these terms.",
                "You may stop using leedie at any time. If you operate a business account and wish to close it or request deletion of account information, contact us using the details in the Contact section, subject to any information we must retain by law."
            ]
        },
        {
            id: "disclaimers",
            title: "10. Disclaimers",
            paragraphs: [
                "To the extent permitted by law, leedie is provided on an 'as available' basis. We do not endorse or guarantee the quality, safety, legality, accuracy or availability of any business, product, service, offer or third-party platform linked through leedie.",
                "You should make your own enquiries and exercise appropriate care before entering into a transaction with a business. Any dispute about a product, service, payment, delivery or agreement should be raised with the relevant business in the first instance.",
                "Nothing in these terms excludes a right or remedy that cannot lawfully be excluded under South African law."
            ]
        },
        {
            id: "liability",
            title: "11. Limitation of liability",
            paragraphs: [
                "To the extent permitted by applicable law, leedie will not be liable for indirect, incidental, special or consequential loss, loss of profits, loss of data, loss of goodwill, or losses arising from a transaction or communication between a customer and a business or from the acts or omissions of a third-party platform.",
                "Nothing in these terms limits liability where doing so would be unlawful, including liability that cannot be excluded under the Consumer Protection Act or other applicable legislation."
            ]
        },
        {
            id: "indemnity",
            title: "12. Your responsibility for claims",
            paragraphs: [
                "To the extent permitted by law, you are responsible for claims, losses and costs arising from your unlawful use of leedie, your breach of these terms, or content you publish without the necessary rights. This does not apply to the extent a claim results from leedie&apos;s own breach of law or a responsibility that cannot legally be transferred to you."
            ]
        },
        {
            id: "privacy",
            title: "13. Privacy",
            paragraphs: [
                "Our Privacy Policy explains how leedie processes personal information. By using the service, you acknowledge that you have had an opportunity to read that policy.",
                "If you operate a business profile or otherwise process customer personal information, you remain responsible for complying with privacy laws that apply to your business. You must not assume that a customer has consented to marketing or other processing merely because they contacted you."
            ]
        },
        {
            id: "law-disputes",
            title: "14. Governing law and disputes",
            paragraphs: [
                "These terms are governed by the laws of the Republic of South Africa. The parties will first try to resolve a dispute through good-faith discussions. This does not prevent either party from approaching a competent court or regulator, or exercising any non-waivable statutory right."
            ]
        },
        {
            id: "changes-to-terms",
            title: "15. Changes to these terms",
            paragraphs: [
                "We may update these terms to reflect changes to the service, our operations or applicable law. The latest version will be published on this page with an updated date. Continued use of leedie after updated terms take effect constitutes acceptance to the extent permitted by law. If you do not agree, you should stop using the affected service."
            ]
        },
        {
            id: "contact",
            title: "16. Contact",
            paragraphs: [
                "For questions about these terms, contact the leedie team. The details below must be completed with the operator's verified legal and contact information before publication as a final legal notice.",
                "Legal entity: [Insert full registered legal name]",
                "Email: [Insert monitored business contact email]",
                "Physical or registered address: [Insert business address]"
            ]
        }
    ]
};

function Logo() {
    return (
        <Link href="/" className="brand" aria-label="leedie home">
            <span className="brand-symbol">+</span>
            <span>leedie</span>
        </Link>
    );
}

export default function LegalDocument({
    type
}: {
    type: "privacy" | "terms";
}) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const content = type === "privacy" ? privacyContent : termsContent;

    useEffect(() => {
        if (!mobileMenuOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMobileMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [mobileMenuOpen]);

    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <>
            <header className="site-header">
                <div className="nav-shell">
                    <Logo />

                    <nav className="desktop-nav" aria-label="Main navigation">
                        <Link href="/#features">What you get</Link>
                        <Link href="/#how-it-works">How it works</Link>
                        <Link href="/#pricing">Pricing</Link>
                        <Link href="/#faq">FAQs</Link>
                    </nav>

                    <div className="nav-actions">
                        <Link className="login-link" href="https://app.leedie.co.za/login">
                            Log in
                        </Link>
                        <Link
                            className="button button-dark nav-cta"
                            href="https://app.leedie.co.za/register"
                        >
                            Get started <ArrowUpRight size={16} />
                        </Link>
                    </div>

                    <button
                        className="mobile-menu-toggle"
                        type="button"
                        aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="legal-mobile-navigation"
                        onClick={() => setMobileMenuOpen((open) => !open)}
                    >
                        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>

                <nav
                    id="legal-mobile-navigation"
                    className={`mobile-nav ${mobileMenuOpen ? "mobile-nav-open" : ""}`}
                    aria-label="Mobile navigation"
                    aria-hidden={!mobileMenuOpen}
                >
                    <div className="mobile-nav-links">
                        <Link href="/#features" onClick={closeMobileMenu}>
                            What you get
                        </Link>
                        <Link href="/#how-it-works" onClick={closeMobileMenu}>
                            How it works
                        </Link>
                        <Link href="/#pricing" onClick={closeMobileMenu}>
                            Pricing
                        </Link>
                        <Link href="/#faq" onClick={closeMobileMenu}>
                            FAQs
                        </Link>
                    </div>
                    <div className="mobile-nav-actions">
                        <Link className="mobile-nav-login" href="https://app.leedie.co.za/login" onClick={closeMobileMenu}>
                            Log in
                        </Link>
                        <Link className="mobile-nav-cta" href="https://app.leedie.co.za/register" onClick={closeMobileMenu}>
                            Get started <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </nav>
            </header>

            <main className={styles.legalPage}>
                <section className={styles.legalHero}>
                    <div className={styles.heroInner}>
                        <span className={styles.eyebrow}>{content.eyebrow}</span>
                        <h1>{content.title}</h1>
                        <p>{content.intro}</p>
                        <div className={styles.updated}>
                            <span className={styles.updatedDot} />
                            Last updated {content.updated}
                        </div>
                    </div>
                </section>

                <div className={styles.documentLayout}>
                    <aside className={styles.contents}>
                        <span className={styles.contentsTitle}>ON THIS PAGE</span>
                        <nav aria-label="Page contents">
                            {content.sections.map((section) => (
                                <a key={section.id} href={`#${section.id}`}>
                                    {section.title.replace(/^\d+\.\s*/, "")}
                                </a>
                            ))}
                        </nav>
                        <div className={styles.documentSwitch}>
                            <span>Related document</span>
                            <a href={type === "privacy" ? "/terms" : "/privacy"}>
                                {type === "privacy" ? "Terms of service" : "Privacy policy"}
                                <ArrowUpRight size={14} />
                            </a>
                        </div>
                    </aside>

                    <article className={styles.document}>
                        <div className={styles.documentNotice}>
                            <strong>Please note</strong>
                            <p>
                                This page describes leedie&apos;s current social-commerce model. It is a working legal draft and should be reviewed against the operator&apos;s actual data practices and legal details before being treated as final.
                            </p>
                        </div>

                        {content.sections.map((section) => (
                            <section
                                className={styles.documentSection}
                                id={section.id}
                                key={section.id}
                            >
                                <h2>{section.title}</h2>
                                {section.paragraphs?.map((paragraph, index) => (
                                    <p key={`${section.id}-p-${index}`}>{paragraph}</p>
                                ))}
                                {section.bullets && (
                                    <ul>
                                        {section.bullets.map((bullet) => (
                                            <li key={bullet}>{bullet}</li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                        ))} 
                    </article>
                </div>
            </main>

            <footer className="site-footer">
                <div className="footer-main" style={{ maxWidth: "var(--content-width)" }}>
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
                        <Link href="/#features" onClick={closeMobileMenu}>
                            What you get
                        </Link>
                        <Link href="/#how-it-works" onClick={closeMobileMenu}>
                            How it works
                        </Link>
                        <Link href="/#pricing" onClick={closeMobileMenu}>
                            Pricing
                        </Link>
                        <Link href="/#faq" onClick={closeMobileMenu}>
                            FAQs
                        </Link>
                    </div>

                    <div className="footer-column">
                        <strong>Get in touch</strong>
                        <Link href="https://app.leedie.co.za/login" onClick={closeMobileMenu}>
                            Log in
                        </Link>
                        <Link href="https://app.leedie.co.za/register" onClick={closeMobileMenu}>
                            Get started
                        </Link>
                    </div>

                    <div className="footer-chat-anchor" aria-hidden="true" />
                </div>

                <div className="footer-bottom" style={{ maxWidth: "var(--content-width)" }}>
                    <span>© {new Date().getFullYear()} leedie. All rights reserved.</span>
                    <div>
                        <Link href="/privacy" onClick={closeMobileMenu}>
                            Privacy
                        </Link>
                        <Link href="/terms" onClick={closeMobileMenu}>
                            Terms
                        </Link>
                    </div>
                    <span>
                        Made for the way you sell. <span className="footer-heart">♥</span>
                    </span>
                </div>
            </footer>
        </>
    );
}
