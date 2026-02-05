"use client";

import Link from "next/link";
import { Search, Filter, ArrowUpRight } from "lucide-react";

const TICKETS = [
    { id: "TCK-9901", customer: "Acme Corp", dca: "Eagle Collections", amount: "$15,000", status: "Negotiating", date: "Feb 1" },
    { id: "TCK-9902", customer: "Globex Inc", dca: "Global Recover", amount: "$4,200", status: "New", date: "Feb 1" },
    { id: "TCK-9903", customer: "Soylent Corp", dca: "Eagle Collections", amount: "$50,000", status: "Payment Pending", date: "Jan 30" },
    { id: "TCK-9904", customer: "Umbrella Corp", dca: "Apex Agencies", amount: "$120,500", status: "Escalated", date: "Jan 28" },
    { id: "TCK-9905", customer: "Cyberdyne Systems", dca: "TechCollect", amount: "$8,900", status: "New", date: "Jan 25" },
];

export default function TicketList() {
    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Active Tickets</h1>
                    <p className="text-slate-400">Manage and oversee all debt collection cases.</p>
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-3 text-slate-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search tickets..."
                            className="bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500 w-64"
                        />
                    </div>
                    <button className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                        <Filter size={18} /> Filter
                    </button>
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-sm text-left text-slate-400">
                    <thead className="text-xs text-slate-400 uppercase bg-slate-950/50 border-b border-slate-800">
                        <tr>
                            <th className="px-6 py-4">Ticket ID</th>
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Assigned DCA</th>
                            <th className="px-6 py-4">Amount</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Created</th>
                            <th className="px-6 py-4">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {TICKETS.map((ticket) => (
                            <tr key={ticket.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4 font-medium text-white">{ticket.id}</td>
                                <td className="px-6 py-4">{ticket.customer}</td>
                                <td className="px-6 py-4 text-orange-400">{ticket.dca}</td>
                                <td className="px-6 py-4 font-bold text-white">{ticket.amount}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium 
                      ${ticket.status === 'New' ? 'bg-blue-500/20 text-blue-400' : ''}
                      ${ticket.status === 'Negotiating' ? 'bg-yellow-500/20 text-yellow-500' : ''}
                      ${ticket.status === 'Payment Pending' ? 'bg-green-500/20 text-green-500' : ''}
                      ${ticket.status === 'Escalated' ? 'bg-red-500/20 text-red-500' : ''}
                    `}>
                                        {ticket.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">{ticket.date}</td>
                                <td className="px-6 py-4">
                                    <Link
                                        href={ticket.id === 'TCK-9901' ? '/fedex/tickets/TCK-9901' : '#'}
                                        className="inline-flex items-center gap-1 text-orange-500 hover:text-orange-400 font-medium transition-colors"
                                    >
                                        View <ArrowUpRight size={14} />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
