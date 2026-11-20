import type { Metadata, Viewport } from "next";
import SupportChat from "../components/support-chat/SupportChat";
import "./globals.css";

export const metadata: Metadata = {
    title: {
        default: "leedie - From hello to sold.",
        template: "%s | leedie"
    },
    description:
        "Turn WhatsApp and social conversations into customers. leedie brings your conversations, products, customers and sales together in one simple workspace.",
    applicationName: "leedie",
    manifest: "/manifest.webmanifest",
    keywords: [
        "social commerce",
        "WhatsApp commerce",
        "small business",
        "sales management",
        "customer management",
        "leedie"
    ],
    appleWebApp: {
        capable: true,
        title: "leedie",
        statusBarStyle: "default"
    },
    openGraph: {
        title: "leedie — From hello to sold.",
        description:
            "Chat. Sell. Repeat. The commerce workspace for businesses that sell through conversations.",
        siteName: "leedie",
        type: "website"
    }
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#F4A36C"
};

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                {children}
                <SupportChat />
            </body>
        </html>
    );
}
