"use client";

import { useState } from "react";
import { Send, Shield, Lock, Globe, User, Building2, CheckCircle, AlertTriangle } from "lucide-react";

// Mock Ticket Data
const TICKET = {
    id: "TCK-9901",
    customer: { name: "Acme Corp", contact: "John Doe", email: "john@acme.com", phone: "+1 555-0199" },
    dca: { name: "Eagle Collections", agent: "Sarah Connors" },
    debt: { amount: "$15,000.00", due: "Dec 1st, 2025", age: "65 Days", risk: "Medium" },
    status: "Negotiating",
};

// Mock Messages
const INITIAL_MESSAGES = [
    { id: 1, sender: "System", type: "event", body: "Ticket Created. Assigned to Eagle Collections via AI Allocation.", time: "Feb 1, 09:00 AM" },
    { id: 2, sender: "Sarah (DCA)", type: "internal", body: "Called customer. They are disputing the late fees.", time: "Feb 1, 10:30 AM" },
    { id: 3, sender: "John (Customer)", type: "public", body: "We never received the original invoice for $5,000 of this. Can you send proof?", time: "Feb 2, 02:15 PM" },
    { id: 4, sender: "Sarah (DCA)", type: "internal", body: "@FedExAdmin Customer is asking for proof. I will upload the original PDF.", time: "Feb 2, 02:20 PM" },
];

export default function TicketDetail() {
    const [activeTab, setActiveTab] = useState("chat");
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [newMessage, setNewMessage] = useState("");
    const [messageType, setMessageType] = useState<"public" | "internal" | "fedex_direct">("public");

    const handleSend = () => {
        if (!newMessage) return;
        setMessages([...messages, {
            id: messages.length + 1,
            sender: "FedEx Admin",
            type: messageType as any,
            body: newMessage,
            time: "Just now"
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
                            <h1 className="text-xl font-bold text-white">{TICKET.id} - {TICKET.customer.name}</h1>
                            <span className="px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-500 text-xs border border-yellow-500/20">
                                {TICKET.status}
                            </span>
                        </div>
                        <p className="text-sm text-slate-400 mt-1">Due: {TICKET.debt.due} • Age: {TICKET.debt.age}</p>
                    </div>
                    <div className="text-right">
                        <div className="text-2xl font-bold text-white">{TICKET.debt.amount}</div>
                        <div className="text-xs text-orange-400 font-medium">{TICKET.debt.risk} Risk Score</div>
                    </div>
                </div>

                {/* Messages Feed */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-950">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex flex-col ${msg.sender.includes("Customer") ? 'items-start' : 'items-end'}`}>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-bold text-slate-400">{msg.sender}</span>
                                <span className="text-[10px] text-slate-600">{msg.time}</span>
                                {msg.type === "internal" && <span className="flex items-center text-[10px] text-purple-400"><Lock size={10} className="mr-1" /> Internal</span>}
                                {msg.type === "fedex_direct" && <span className="flex items-center text-[10px] text-red-400"><Shield size={10} className="mr-1" /> Direct</span>}
                            </div>

                            {msg.type === 'event' ? (
                                <div className="p-2 text-xs bg-slate-800/50 text-slate-500 rounded border border-slate-800 self-center">
                                    {msg.body}
                                </div>
                            ) : (
                                <div className={`p-4 rounded-xl max-w-lg shadow-sm border
                    ${msg.type === 'internal' ? 'bg-purple-900/10 border-purple-500/20 text-purple-100' : ''}
                    ${msg.type === 'fedex_direct' ? 'bg-red-900/10 border-red-500/20 text-red-100' : ''}
                    ${msg.type === 'public' && msg.sender.includes("Customer") ? 'bg-slate-800 border-slate-700 text-white' : ''}
                     ${msg.type === 'public' && !msg.sender.includes("Customer") ? 'bg-orange-500 text-white border-transparent' : ''}
                 `}>
                                    {msg.body}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-slate-800 bg-slate-900">
                    <div className="flex gap-2 mb-2">
                        <button
                            onClick={() => setMessageType("public")}
                            className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs transition-colors ${messageType === 'public' ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                            <Globe size={12} /> Public Reply
                        </button>
                        <button
                            onClick={() => setMessageType("internal")}
                            className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs transition-colors ${messageType === 'internal' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                            <Lock size={12} /> Internal Note
                        </button>
                        <button
                            onClick={() => setMessageType("fedex_direct")}
                            className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs transition-colors ${messageType === 'fedex_direct' ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                            <Shield size={12} /> FedEx Direct (Private)
                        </button>
                    </div>

                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder={`Type a ${messageType} message...`}
                            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-orange-500 transition-colors text-white placeholder-slate-500"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        />
                        <button onClick={handleSend} className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-lg transition-colors">
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Sidebar: Context Panel */}
            <div className="w-80 bg-slate-900/30 border-l border-slate-800 p-6 overflow-y-auto">
                <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6">Case Details</h2>

                {/* Customer Card */}
                <div className="mb-6">
                    <h3 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-2"><User size={12} /> Customer</h3>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                        <div className="font-bold text-white">{TICKET.customer.name}</div>
                        <div className="text-xs text-slate-400">{TICKET.customer.contact}</div>
                        <div className="text-xs text-orange-400 mt-1 cursor-pointer hover:underline">{TICKET.customer.email}</div>
                    </div>
                </div>

                {/* DCA Card */}
                <div className="mb-6">
                    <h3 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-2"><Building2 size={12} /> Assigned Agency</h3>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                        <div className="font-bold text-white">{TICKET.dca.name}</div>
                        <div className="text-xs text-slate-400">Agent: {TICKET.dca.agent}</div>
                        <button className="mt-2 text-xs w-full py-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 transition-colors">Reassign DCA</button>
                    </div>
                </div>

                {/* Actions */}
                <div>
                    <h3 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-2"><CheckCircle size={12} /> Actions</h3>
                    <div className="space-y-2">
                        <button className="w-full py-2 bg-green-500/10 hover:bg-green-500/20 text-green-500 border border-green-500/20 rounded-lg text-sm font-medium transition-colors">
                            Approve Payment Plan
                        </button>
                        <button className="w-full py-2 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 border border-yellow-500/20 rounded-lg text-sm font-medium transition-colors">
                            Offer Discount (Waive Fee)
                        </button>
                        <button className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded-lg text-sm font-medium transition-colors">
                            Escalate to Legal
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
