"use client";

import { useState } from "react";
import { Send, Lock, Globe, User, Phone, Mail, FileText } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface DCATicketClientProps {
    ticket: any;
    initialMessages: any[];
    currentUserRole: string;
}

export default function DCATicketClient({ ticket, initialMessages, currentUserRole }: DCATicketClientProps) {
    const [messages, setMessages] = useState(initialMessages);
    const [newMessage, setNewMessage] = useState("");
    // DCAs can speak Publicly to Customer or Internally to their Agency/FedEx
    const [messageType, setMessageType] = useState<"PUBLIC" | "AGENCY_INTERNAL">("PUBLIC");

    const handleSend = () => {
        if (!newMessage) return;
        setMessages([...messages, {
            id: Date.now(),
            senderName: "Sarah Connors", // Mock
            senderRole: "DCA_AGENT",
            visibility: messageType,
            body: newMessage,
            createdAt: new Date().toISOString()
        }]);
        setNewMessage("");
    };

    return (
        <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden">
            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col border-r border-slate-800">
                {/* Header */}
                <div className="p-6 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-xl font-bold text-white">Case #{ticket.id.substring(0, 8)}</h1>
                            <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-xs border border-blue-500/20">
                                {ticket.status}
                            </span>
                        </div>
                        <p className="text-sm text-slate-400 mt-1">Invoice Ref: {ticket.invoiceRef}</p>
                    </div>
                </div>

                {/* Messages Feed */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-950">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex flex-col ${msg.senderRole === "CUSTOMER_CONTACT" ? 'items-start' : 'items-end'}`}>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-bold text-slate-400">{msg.senderName} ({msg.senderRole})</span>
                                <span className="text-[10px] text-slate-600">
                                    {msg.createdAt ? formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true }) : ''}
                                </span>
                                {msg.visibility === "AGENCY_INTERNAL" && <span className="flex items-center text-[10px] text-purple-400"><Lock size={10} className="mr-1" /> Internal</span>}
                            </div>

                            <div className={`p-4 rounded-xl max-w-lg shadow-sm border
                  ${msg.visibility === 'AGENCY_INTERNAL' ? 'bg-purple-900/10 border-purple-500/20 text-purple-100' : ''}
                  ${msg.senderRole === "CUSTOMER_CONTACT" ? 'bg-slate-800 border-slate-700 text-white' : ''}
                  ${msg.senderRole !== "CUSTOMER_CONTACT" && msg.visibility !== 'AGENCY_INTERNAL' ? 'bg-blue-600 text-white border-transparent' : ''}
               `}>
                                {msg.body}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-slate-800 bg-slate-900">
                    <div className="flex gap-2 mb-2">
                        <button
                            onClick={() => setMessageType("PUBLIC")}
                            className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs transition-colors ${messageType === 'PUBLIC' ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                            <Globe size={12} /> Reply to Customer
                        </button>
                        <button
                            onClick={() => setMessageType("AGENCY_INTERNAL")}
                            className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs transition-colors ${messageType === 'AGENCY_INTERNAL' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                            <Lock size={12} /> Internal Note
                        </button>
                    </div>

                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder={`Type a ${messageType} message...`}
                            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors text-white placeholder-slate-500"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        />
                        <button onClick={handleSend} className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-lg transition-colors">
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Sidebar: Context Panel */}
            <div className="w-80 bg-slate-900/30 border-l border-slate-800 p-6 overflow-y-auto">
                <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6">Debtor Details</h2>

                <div className="mb-6 bg-slate-950 p-4 rounded-lg border border-slate-800">
                    <div className="flex items-center gap-2 mb-2 text-slate-300 font-bold">
                        <User size={16} /> {ticket.customerName}
                    </div>
                    <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-slate-400">
                            <Phone size={14} /> {ticket.customerPhone}
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                            <Mail size={14} /> {ticket.customerEmail}
                        </div>
                    </div>
                </div>

                <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                    <p className="text-xs text-red-300 font-bold uppercase mb-1">Total Outstanding</p>
                    <p className="text-2xl font-bold text-white">${ticket.amount?.toLocaleString()}</p>
                </div>

                <div>
                    <h3 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-2"><FileText size={12} /> Standard Operating Procedures</h3>
                    <div className="text-xs text-slate-400 bg-slate-900 p-3 rounded border border-slate-800">
                        1. Verify debtor identity.<br />
                        2. Record promise to pay.<br />
                        3. If disputing, request docs via portal.
                    </div>
                </div>
            </div>
        </div>
    );
}
