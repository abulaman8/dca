"use client";

import { useState } from "react";
import { Send, Shield, Lock, Globe, User, Building2, CheckCircle, X } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface TicketDetailClientProps {
    ticket: any;
    initialMessages: any[];
    currentUserRole: string;
}

export default function TicketDetailClient({ ticket, initialMessages, currentUserRole }: TicketDetailClientProps) {
    const [messages, setMessages] = useState(initialMessages);
    const [newMessage, setNewMessage] = useState("");
    const [messageType, setMessageType] = useState<"PUBLIC" | "AGENCY_INTERNAL" | "FEDEX_DIRECT">("PUBLIC");

    // Dialog States
    const [showDiscountDialog, setShowDiscountDialog] = useState(false);
    // Calculated State for Discount
    const [discountAmount, setDiscountAmount] = useState("");
    const currentBalance = ticket.amount || 0;

    const handleSend = () => {
        if (!newMessage) return;
        setMessages([...messages, {
            id: Date.now(),
            senderName: "FedEx Admin",
            senderRole: "FEDEX_ADMIN",
            visibility: messageType,
            body: newMessage,
            createdAt: new Date().toISOString()
        }]);
        setNewMessage("");
    };

    return (
        <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden relative">
            {/* Modal Overlays */}
            {showDiscountDialog && (
                <div className="absolute inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                            <h3 className="font-bold text-white">Negotiate Discount / Waive Amount</h3>
                            <button onClick={() => setShowDiscountDialog(false)} className="text-slate-400 hover:text-white">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="flex justify-between items-center bg-slate-950 p-4 rounded-lg border border-slate-800">
                                <span className="text-slate-400">Current Balance Due</span>
                                <span className="font-bold text-white text-lg">${currentBalance.toLocaleString()}</span>
                            </div>

                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Discount Amount to Waive ($)</label>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    className="w-full bg-slate-950 border border-slate-700 rounded p-3 text-white font-mono focus:border-orange-500 focus:outline-none"
                                    value={discountAmount}
                                    onChange={(e) => setDiscountAmount(e.target.value)}
                                />
                            </div>

                            {/* Simplified Calculation Preview */}
                            {discountAmount && !isNaN(parseFloat(discountAmount)) && (
                                <div className="flex justify-between items-center bg-green-500/10 p-3 rounded-lg border border-green-500/20">
                                    <span className="text-green-400 text-sm">New Balance After Waiver</span>
                                    <span className="font-bold text-green-400">
                                        ${(currentBalance - parseFloat(discountAmount)).toLocaleString()}
                                    </span>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Negotiation Note</label>
                                <textarea className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-white h-20 text-sm focus:border-orange-500 focus:outline-none" placeholder="Reason for this discount..." />
                            </div>
                            <div className="pt-2">
                                <button onClick={() => setShowDiscountDialog(false)} className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg transition-colors">
                                    Apply Discount
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col border-r border-slate-800">
                {/* Header */}
                <div className="p-6 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-xl font-bold text-white">{ticket.id.substring(0, 8)}... - {ticket.customerName}</h1>
                            <span className="px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-500 text-xs border border-yellow-500/20">
                                {ticket.status}
                            </span>
                        </div>
                        <p className="text-sm text-slate-400 mt-1">Due: {ticket.dueDate || 'N/A'}</p>
                    </div>
                    <div className="text-right">
                        <div className="text-2xl font-bold text-white">${ticket.amount?.toLocaleString()}</div>
                        <div className="text-xs text-orange-400 font-medium">{ticket.priority} Priority</div>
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
                                {msg.visibility === "FEDEX_DIRECT" && <span className="flex items-center text-[10px] text-red-400"><Shield size={10} className="mr-1" /> Direct</span>}
                            </div>

                            <div className={`p-4 rounded-xl max-w-lg shadow-sm border
                  ${msg.visibility === 'AGENCY_INTERNAL' ? 'bg-purple-900/10 border-purple-500/20 text-purple-100' : ''}
                  ${msg.visibility === 'FEDEX_DIRECT' ? 'bg-red-900/10 border-red-500/20 text-red-100' : ''}
                  ${msg.visibility === 'PUBLIC' && msg.senderRole === "CUSTOMER_CONTACT" ? 'bg-slate-800 border-slate-700 text-white' : ''}
                   ${msg.visibility === 'PUBLIC' && msg.senderRole !== "CUSTOMER_CONTACT" ? 'bg-orange-500 text-white border-transparent' : ''}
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
                            className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs transition-colors ${messageType === 'PUBLIC' ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                            <Globe size={12} /> Public Reply
                        </button>
                        <button
                            onClick={() => setMessageType("AGENCY_INTERNAL")}
                            className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs transition-colors ${messageType === 'AGENCY_INTERNAL' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                            <Lock size={12} /> Internal Note
                        </button>
                        <button
                            onClick={() => setMessageType("FEDEX_DIRECT")}
                            className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs transition-colors ${messageType === 'FEDEX_DIRECT' ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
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
                        <div className="font-bold text-white">{ticket.customerName}</div>
                        <div className="text-xs text-slate-400">{ticket.customerPhone}</div>
                        <div className="text-xs text-orange-400 mt-1 cursor-pointer hover:underline">{ticket.customerEmail}</div>
                    </div>
                </div>

                {/* DCA Card */}
                <div className="mb-6">
                    <h3 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-2"><Building2 size={12} /> Assigned Agency</h3>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                        <div className="font-bold text-white">{ticket.dcaName || 'Unassigned'}</div>
                        <div className="text-xs text-slate-400">Region: {ticket.dcaRegion}</div>
                    </div>
                </div>

                {/* Actions */}
                <div>
                    <h3 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-2"><CheckCircle size={12} /> Actions</h3>
                    <div className="space-y-2">
                        {/* Only 1 simple action now */}
                        <button
                            onClick={() => setShowDiscountDialog(true)}
                            className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-lg text-sm font-medium transition-colors"
                        >
                            Negotiate Discount
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
