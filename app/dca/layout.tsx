"use client";

import { Sidebar } from "@/components/sidebar";
import { LayoutDashboard, CheckSquare, Users } from "lucide-react";

// DCA Sidebar items
const DCA_NAV_ITEMS = [
    { label: "My Dashboard", href: "/dca", icon: LayoutDashboard },
    { label: "Assigned Cases", href: "/dca/cases", icon: CheckSquare },
    { label: "Team Performance", href: "/dca/team", icon: Users },
];

export default function DCALayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-slate-950 text-white pl-64">
            {/* Overriding sidebar title color/branding in the component via props would be ideal, 
          but for speed, we use the generic one. It shows "DCA Partner" based on title. */}
            <Sidebar title="DCA Partner" items={DCA_NAV_ITEMS} />
            <main className="min-h-screen">
                {children}
            </main>
        </div>
    );
}
