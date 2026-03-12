import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "MURMUR — Whispers Move Markets", description: "Markets don't move on headlines. They move on whispers." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return (<html lang="en"><body>{children}</body></html>); }
