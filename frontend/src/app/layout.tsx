import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ApolloWrapper } from "./lib/apollo-wrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "GWH 3D Print Status",
    description: "Check the status of your 3D print order",
};

export default function RootLayout({
    children,
    }: Readonly<{
    children: React.ReactNode;
    }>) {
    return (
        <html lang="es">
            <body className={inter.className}>
                <ApolloWrapper>{children}</ApolloWrapper>
            </body>
        </html>
    );
}
