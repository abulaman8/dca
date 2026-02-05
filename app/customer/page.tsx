import { CreditCard, MessageSquare } from "lucide-react";
import { MOCK_USERS, MOCK_TICKETS } from "@/lib/mock-data";

export default function CustomerDashboard() {
    // 1. Identify "Current" Customer User (Mocking 'John Doe')
    const customerUser = MOCK_USERS.find(u => u.email === "john@acme.com");

    if (!customerUser || !customerUser.relatedEntityId) {
        return <div className="p-8 text-black">Error: Mock data missing.</div>;
    }

    const customerId = customerUser.relatedEntityId;

    // 2. Calculate Total Debt from Mock
    const totalDebt = MOCK_TICKETS
        .filter(t => t.customerId === customerId)
        .reduce((sum, t) => sum + t.amount, 0);

    return (
        <div className="p-8 max-w-5xl mx-auto">
            <header className="mb-12 text-center">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome, {customerUser.name}</h1>
                <p className="text-slate-500">Managing your account with FedEx.</p>
            </header>

            {/* Main Payment Card */}
            <div className="bg-white border text-center border-slate-200 shadow-xl shadow-slate-200/50 rounded-2xl p-8 mb-12">
                <div className="text-slate-500 font-medium mb-2">Total Amount Due</div>
                <div className="text-6xl font-bold text-slate-900 mb-8">${totalDebt.toLocaleString()}</div>

                <div className="flex justify-center gap-4">
                    <button className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white text-lg font-bold rounded-xl shadow-lg shadow-orange-600/20 transition-all flex items-center gap-3">
                        <CreditCard /> Pay Now via Portal
                    </button>
                    <button className="px-8 py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-lg font-bold rounded-xl transition-all flex items-center gap-3">
                        <MessageSquare /> Discuss Payment Plan
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                    <h3 className="font-bold text-slate-800 mb-4">Payment Methods</h3>
                    <div className="space-y-3">
                        <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-center gap-3">
                            <div className="font-bold text-slate-700">ACH / Wire</div>
                            <div className="text-xs text-slate-400">FedEx Bank of America **** 9999</div>
                        </div>
                        <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-center gap-3">
                            <div className="font-bold text-slate-700">Credit Card</div>
                            <div className="text-xs text-slate-400">Visa / Mastercard / Amex</div>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                    <h3 className="font-bold text-slate-800 mb-4">Support</h3>
                    <p className="text-slate-500 text-sm mb-4">Have questions about your invoice? Our team is available 24/7.</p>
                    <a href="#" className="text-orange-600 font-medium hover:underline">Contact Support &rarr;</a>
                </div>
            </div>
        </div>
    );
}
