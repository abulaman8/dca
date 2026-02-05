import { CheckCircle2, Download } from "lucide-react";

const HISTORY = [
    { id: "PAY-8801", date: "Jan 15, 2025", amount: "$5,000.00", method: "Wire Transfer", status: "Completed" },
    { id: "PAY-8802", date: "Dec 10, 2024", amount: "$12,450.00", method: "ACH", status: "Completed" },
    { id: "PAY-8803", date: "Nov 02, 2024", amount: "$2,100.00", method: "Credit Card", status: "Completed" },
];

export default function PaymentHistoryPage() {
    return (
        <div className="p-8 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Payment History</h1>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-sm text-left text-slate-600">
                    <thead className="bg-slate-50 uppercase text-xs text-slate-500 border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-4">Payment ID</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Method</th>
                            <th className="px-6 py-4">Amount</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Receipt</th>
                        </tr>
                    </thead>
                    <tbody>
                        {HISTORY.map((item) => (
                            <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-mono font-medium">{item.id}</td>
                                <td className="px-6 py-4">{item.date}</td>
                                <td className="px-6 py-4">{item.method}</td>
                                <td className="px-6 py-4 font-bold text-slate-900">{item.amount}</td>
                                <td className="px-6 py-4">
                                    <span className="flex items-center gap-1 text-green-600 font-medium text-xs bg-green-50 px-2 py-1 rounded-full w-fit">
                                        <CheckCircle2 size={12} /> {item.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button className="text-slate-400 hover:text-slate-600 transition-colors">
                                        <Download size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
