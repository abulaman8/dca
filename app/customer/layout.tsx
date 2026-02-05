"use client";

import { Sidebar } from "@/components/sidebar";
import { CreditCard, MessageSquare, History } from "lucide-react";

// Customer Sidebar items
const CUSTOMER_NAV_ITEMS = [
    { label: "My Overview", href: "/customer", icon: CreditCard },
    { label: "Messages", href: "/customer/messages", icon: MessageSquare },
    { label: "Payment History", href: "/customer/history", icon: History },
];

export default function CustomerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 pl-64">
            {/* We reuse the sidebar but the sidebar component is currently hardcoded effectively for dark mode.
            Ideally we refactor sidebar to support light mode. 
            For now, let's stick to Dark Mode sidebar to keep consistent Layout feel even if content is light.
         */}
            <Sidebar title="My Portal" items={CUSTOMER_NAV_ITEMS} />
            <main className="min-h-screen bg-white">
                {children}
            </main>
        </div>
    );
}
