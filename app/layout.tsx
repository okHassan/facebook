import type { Metadata } from "next";
import "./globals.css";
import { Roboto_Mono } from "next/font/google";


const robotoMono = Roboto_Mono({
    subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Facebook Clone",
    description: "Generated for facebook app",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body className={robotoMono.className}>
                {children}
            </body>
        </html>
    );
}
