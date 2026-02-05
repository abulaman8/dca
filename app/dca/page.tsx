"use client";

import { CheckCircle2, AlertTriangle, Clock } from "lucide-react";

const TASKS = [
    { id: 1, action: "Call Customer", customer: "Acme Corp", due: "Today", priority: "High" },
    { id: 2, action: "Upload Proof", customer: "Globex Inc", due: "Today", priority: "Medium" },
    { id: 3, action: "Follow-up Email", customer: "Soylent Corp", due: "Tomorrow", priority: "Low" },
];

export default function DCADashboard() {
    return (
        <div className="p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Agency Dashboard</h1>
                <p className="text-slate-400">Eagle Collections Ltd • Recovery Score: 92/100</p>
            </header>

            <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="bg-purple-500/10 border border-purple-500/20 p-6 rounded-xl">
                    <div className="text-purple-400 mb-2"><CheckCircle2 /></div>
                    <div className="text-2xl font-bold text-white">45</div>
                    <div className="text-sm text-slate-400">Cases Resolved (This Month)</div>
                </div>
                <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-xl">
                    <div className="text-blue-400 mb-2"><Clock /></div>
                    <div className="text-2xl font-bold text-white">12</div>
                    <div className="text-sm text-slate-400">Pending Actions</div>
                </div>
                <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-xl">
                    <div className="text-red-400 mb-2"><AlertTriangle /></div>
                    <div className="text-2xl font-bold text-white">3</div>
                    <div className="text-sm text-slate-400">SLA Breaches</div>
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <h2 className="text-lg font-bold text-white mb-6">Today's Priorities</h2>
                <div className="space-y-4">
                    {TASKS.map(task => (
                        <div key={task.id} className="flex items-center justify-between p-4 bg-slate-950 rounded-lg border border-slate-800 hover:border-purple-500/50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className={`size-3 rounded-full ${task.priority === 'High' ? 'bg-red-500' : 'bg-blue-500'}`} />
                                <div>
                                    <div className="font-semibold text-white">{task.action}</div>
                                    <div className="text-sm text-slate-400">{task.customer}</div>
                                </div>
                            </div>
                            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded-lg transition-colors">
                                Start Task
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
