"use client";

import { Sidebar } from "@/components/sidebar";
import { LayoutDashboard, Users, FileText, Settings, BarChart3 } from "lucide-react";

const NAV_ITEMS = [
    { label: "Overview", href: "/fedex", icon: LayoutDashboard },
    { label: "Active Tickets", href: "/fedex/tickets", icon: FileText },
    { label: "DCA Performance", href: "/fedex/dca-performance", icon: BarChart3 },
    { label: "User Management", href: "/fedex/users", icon: Users },
    { label: "Settings", href: "/fedex/settings", icon: Settings },
];

export default function FedExLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-slate-950 text-white pl-64">
            <Sidebar title="FedEx Enterprise" items={NAV_ITEMS} />
            <main className="min-h-screen">
                {children}
            </main>
        </div>
    );
}
