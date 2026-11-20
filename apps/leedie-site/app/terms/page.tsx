import LegalDocument from "../../components/marketing/legal-document";

export const metadata = {
    description:
        "Read the terms that apply when using leedie, the social-commerce platform connecting businesses and customers.",
    alternates: {
        canonical: "/terms"
    }
};

export default function TermsPage() {
    return <LegalDocument type="terms" />;
}
