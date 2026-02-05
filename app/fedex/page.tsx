import { TrendingUp, FileText, AlertCircle, CheckCircle2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { MOCK_TICKETS } from "@/lib/mock-data";

export default function FedExDashboard() {
    // 1. Calculate Stats from Mock Data
    const totalTickets = MOCK_TICKETS.length;
    const activeTickets = MOCK_TICKETS.filter(t => t.status !== 'CLOSED_PAID' && t.status !== 'CLOSED_WRITEOFF').length;

    // 2. Recent Tickets
    const recentTickets = [...MOCK_TICKETS].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const STATS = [
        { label: "Total Recovery Rate", value: "68%", trend: "+12%", color: "text-green-500", icon: TrendingUp },
        { label: "Active Tickets", value: activeTickets.toString(), trend: "Live", color: "text-blue-500", icon: FileText },
        { label: "Critical Escalations", value: "0", trend: "0", color: "text-red-500", icon: AlertCircle },
        { label: "Total Cases", value: totalTickets.toString(), trend: "All Time", color: "text-orange-500", icon: CheckCircle2 },
    ];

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
                            <span className={`text-sm font-medium ${stat.trend.startsWith('+') ? 'text-green-400' : 'text-slate-400'}`}>
                                {stat.trend}
                            </span>
                        </div>
                        <h3 className="text-slate-400 text-sm font-medium mb-1">{stat.label}</h3>
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Recent Activity Table */}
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
                            {recentTickets.map((ticket, i) => (
                                <tr key={i} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-white text-xs font-mono">{ticket.id}</td>
                                    <td className="px-6 py-4">{ticket.customerName}</td>
                                    <td className="px-6 py-4 text-orange-400">{ticket.dcaName || "Unassigned"}</td>
                                    <td className="px-6 py-4 font-bold text-white">${ticket.amount.toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium 
                      ${ticket.status === 'NEW' ? 'bg-blue-500/20 text-blue-400' : ''}
                      ${ticket.status === 'NEGOTIATING' ? 'bg-yellow-500/20 text-yellow-400' : ''}
                      ${ticket.status === 'PAYMENT_PENDING' ? 'bg-green-500/20 text-green-400' : ''}
                    `}>
                                            {ticket.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-xs">
                                        {ticket.createdAt ? formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true }) : 'N/A'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
