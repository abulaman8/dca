"use client";

import { Card } from "@/components/ui/card"; // Placeholder, simplified below
import { TrendingUp, Users, AlertCircle, CheckCircle2 } from "lucide-react";

// Mock Data
const STATS = [
    { label: "Total Recovery Rate", value: "68%", trend: "+12%", color: "text-green-500", icon: TrendingUp },
    { label: "Active Tickets", value: "1,204", trend: "-5%", color: "text-blue-500", icon: FileText },
    { label: "Critical Escalations", value: "12", trend: "+2", color: "text-red-500", icon: AlertCircle },
    { label: "Cases Closed (MTD)", value: "450", trend: "+8%", color: "text-orange-500", icon: CheckCircle2 },
];

const RECENT_TICKETS = [
    { id: "TCK-9901", customer: "Acme Corp", dca: "Eagle Collections", amount: "$15,000", status: "Negotiating", time: "2m ago" },
    { id: "TCK-9902", customer: "Globex Inc", dca: "Global Recover", amount: "$4,200", status: "New", time: "15m ago" },
    { id: "TCK-9903", customer: "Soylent Corp", dca: "Eagle Collections", amount: "$50,000", status: "Payment Pending", time: "1h ago" },
    { id: "TCK-9904", customer: "Umbrella Corp", dca: "Apex Agencies", amount: "$120,500", status: "Escalated", time: "3h ago" },
];

import { FileText } from "lucide-react";

export default function FedExDashboard() {
    return (
        <div className="p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
                <p className="text-slate-400">Welcome back, FedEx Admin. Here's what's happening today.</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {STATS.map((stat, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-lg bg-white/5 ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                            <span className={`text-sm font-medium ${stat.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                                {stat.trend}
                            </span>
                        </div>
                        <h3 className="text-slate-400 text-sm font-medium mb-1">{stat.label}</h3>
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Recent Activity Table (Simplified) */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-white">Live Ticket Feed</h2>
                    <button className="text-sm text-orange-400 hover:text-orange-300">View All</button>
                </div>
                <div className="relative overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-400">
                        <thead className="text-xs text-slate-400 uppercase bg-slate-950/50">
                            <tr>
                                <th className="px-6 py-3">Ticket ID</th>
                                <th className="px-6 py-3">Customer</th>
                                <th className="px-6 py-3">Assigned Prioritized DCA</th>
                                <th className="px-6 py-3">Amount</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Last Update</th>
                            </tr>
                        </thead>
                        <tbody>
                            {RECENT_TICKETS.map((ticket, i) => (
                                <tr key={i} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-white">{ticket.id}</td>
                                    <td className="px-6 py-4">{ticket.customer}</td>
                                    <td className="px-6 py-4 text-orange-400">{ticket.dca}</td>
                                    <td className="px-6 py-4 font-bold text-white">{ticket.amount}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium 
                      ${ticket.status === 'New' ? 'bg-blue-500/20 text-blue-400' : ''}
                      ${ticket.status === 'Negotiating' ? 'bg-yellow-500/20 text-yellow-400' : ''}
                      ${ticket.status === 'Payment Pending' ? 'bg-green-500/20 text-green-400' : ''}
                      ${ticket.status === 'Escalated' ? 'bg-red-500/20 text-red-400' : ''}
                    `}>
                                            {ticket.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">{ticket.time}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
