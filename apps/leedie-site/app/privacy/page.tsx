import LegalDocument from "../../components/marketing/legal-document";

export const metadata = {
    description:
        "Learn how leedie handles personal information when businesses and customers connect through social and messaging platforms.",
    alternates: {
        canonical: "/privacy"
    }
};

export default function PrivacyPage() {
    return <LegalDocument type="privacy" />;
}
