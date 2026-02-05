"use client";

import { useState } from "react";
import { Send, MessageSquare, CreditCard } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface CustomerTicketClientProps {
    ticket: any;
    initialMessages: any[];
}

export default function CustomerTicketClient({ ticket, initialMessages }: CustomerTicketClientProps) {
    const [messages, setMessages] = useState(initialMessages);
    const [newMessage, setNewMessage] = useState("");

    const handleSend = () => {
        if (!newMessage) return;
        setMessages([...messages, {
            id: Date.now(),
            senderName: "You",
            senderRole: "CUSTOMER_CONTACT",
            body: newMessage,
            createdAt: new Date().toISOString()
        }]);
        setNewMessage("");
    };

    return (
        <div className="flex h-screen bg-slate-50 text-slate-800 overflow-hidden">
            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col max-w-4xl mx-auto bg-white border-x border-slate-200 shadow-sm my-4 rounded-xl overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-slate-100 bg-white flex justify-between items-center">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                                <MessageSquare size={20} />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-slate-900">Support Request</h1>
                                <p className="text-sm text-slate-500">Ref: {ticket.invoiceRef}</p>
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-sm text-slate-500">Balance Due</div>
                        <div className="text-xl font-bold text-slate-900">${ticket.amount?.toLocaleString()}</div>
                    </div>
                </div>

                {/* Messages Feed */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex flex-col ${msg.senderRole === "CUSTOMER_CONTACT" ? 'items-end' : 'items-start'}`}>

                            <div className={`p-4 rounded-2xl max-w-lg shadow-sm text-sm
                  ${msg.senderRole === "CUSTOMER_CONTACT" ? 'bg-orange-600 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none'}
               `}>
                                {msg.body}
                            </div>
                            <div className="text-[10px] text-slate-400 mt-1 px-1">
                                {msg.senderRole === "CUSTOMER_CONTACT" ? "You" : msg.senderName} • {msg.createdAt ? formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true }) : ''}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-slate-100 bg-white">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Type your message here..."
                            className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-orange-500 transition-colors text-slate-800"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        />
                        <button onClick={handleSend} className="bg-slate-900 hover:bg-slate-800 text-white p-3 rounded-lg transition-colors">
                            <Send size={18} />
                        </button>
                    </div>
                    <div className="mt-4 flex justify-between items-center pt-4 border-t border-slate-100">
                        <p className="text-xs text-slate-400">
                            You are chatting with {ticket.dcaName || 'FedEx Support'}.
                        </p>
                        <button className="text-xs font-bold text-orange-600 flex items-center gap-1 hover:underline">
                            <CreditCard size={12} /> Make a Payment
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
