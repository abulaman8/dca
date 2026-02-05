import Link from "next/link";
import { MessageSquare, ArrowRight } from "lucide-react";
import { MOCK_USERS, MOCK_TICKETS } from "@/lib/mock-data";

export default function CustomerMessagesPage() {
    const customerUser = MOCK_USERS.find(u => u.email === "john@acme.com");

    if (!customerUser?.relatedEntityId) return <div>Error</div>;

    const myTickets = MOCK_TICKETS.filter(t => t.customerId === customerUser.relatedEntityId);

    return (
        <div className="p-8 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Message Center</h1>

            <div className="space-y-4">
                {myTickets.length === 0 ? (
                    <p className="text-slate-500">No active conversations.</p>
                ) : (
                    myTickets.map(ticket => (
                        <Link href={`/customer/messages/${ticket.id}`} key={ticket.id} className="block group">
                            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md hover:border-orange-500 transition-all">
                                <div className="flex justify-between items-center mb-2">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                                            <MessageSquare size={20} />
                                        </div>
                                        <span className="font-bold text-slate-800">Support Request regarding Invoice #{ticket.invoiceRef}</span>
                                    </div>
                                    <span className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded">
                                        {ticket.status}
                                    </span>
                                </div>
                                <p className="text-slate-500 text-sm ml-12 mb-4">
                                    Click to view conversation and updates regarding this outstanding balance.
                                </p>
                                <div className="ml-12 flex items-center text-orange-600 text-sm font-bold group-hover:translate-x-1 transition-transform">
                                    Open Conversation <ArrowRight size={16} className="ml-1" />
                                </div>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}
