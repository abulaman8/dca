import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MOCK_USERS, MOCK_TICKETS } from "@/lib/mock-data";

export default function DCACasesPage() {
    const dcaUser = MOCK_USERS.find(u => u.email === "sarah@eagle.com");

    if (!dcaUser?.relatedEntityId) return <div>Error: Mock data missing</div>;

    const assignedTickets = MOCK_TICKETS.filter(t => t.assignedDcaId === dcaUser.relatedEntityId);

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-8">Assigned Cases</h1>

            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-sm text-left text-slate-400">
                    <thead className="text-xs text-slate-400 uppercase bg-slate-950/50 border-b border-slate-800">
                        <tr>
                            <th className="px-6 py-4">Ticket ID</th>
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Priority</th>
                            <th className="px-6 py-4">Amount</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {assignedTickets.map((ticket) => (
                            <tr key={ticket.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                                <td className="px-6 py-4 font-medium text-white text-xs font-mono">{ticket.id}</td>
                                <td className="px-6 py-4">{ticket.customerName}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold 
                        ${ticket.priority === 'HIGH' ? 'bg-red-500/20 text-red-400' :
                                            ticket.priority === 'MEDIUM' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-blue-500/20 text-blue-400'}
                     `}>
                                        {ticket.priority}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-bold text-white">${ticket.amount.toLocaleString()}</td>
                                <td className="px-6 py-4">{ticket.status}</td>
                                <td className="px-6 py-4">
                                    <Link
                                        href={`/dca/cases/${ticket.id}`}
                                        className="inline-flex items-center gap-1 text-purple-400 hover:text-purple-300 font-medium transition-colors"
                                    >
                                        Work Case <ArrowUpRight size={14} />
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
