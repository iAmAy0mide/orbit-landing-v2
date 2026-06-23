import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orbit — The project hub for freelancers who hate admin",
  description:
    "Manage clients, projects, and invoices in one place. Built for freelancers who'd rather be doing great work than chasing it.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
