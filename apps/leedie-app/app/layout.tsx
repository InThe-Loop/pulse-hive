import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "leedie - From hello to sold.",
    description: "Your social commerce business, all in one place.",
    applicationName: "leedie",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
