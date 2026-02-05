"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

// Mock Performance Data
const RANKING_DATA = [
    { name: 'Eagle Collections', score: 92, recovered: 450000, cases: 120 },
    { name: 'Global Recover', score: 88, recovered: 320000, cases: 95 },
    { name: 'Apex Agencies', score: 76, recovered: 150000, cases: 60 },
    { name: 'TechCollect', score: 65, recovered: 80000, cases: 40 },
];

const TREND_DATA = [
    { month: 'Jan', rate: 65 },
    { month: 'Feb', rate: 68 },
    { month: 'Mar', rate: 72 },
    { month: 'Apr', rate: 70 },
    { month: 'May', rate: 75 },
    { month: 'Jun', rate: 78 },
];

export default function DCAPerformancePage() {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-8">DCA Performance Analytics</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Chart 1: Recovery Volume */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                    <h3 className="text-lg font-semibold text-white mb-6">Total Recovery Volume ($)</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={RANKING_DATA}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                                <YAxis stroke="#94a3b8" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Bar dataKey="recovered" fill="#f97316" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Chart 2: Recovery Rate Trend */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                    <h3 className="text-lg font-semibold text-white mb-6">Global Recovery Rate Trend (%)</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={TREND_DATA}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="month" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Line type="monotone" dataKey="rate" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Detailed Table */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-slate-800">
                    <h3 className="text-lg font-semibold text-white">Agency Rankings</h3>
                </div>
                <table className="w-full text-sm text-left text-slate-400">
                    <thead className="bg-slate-950/50 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Rank</th>
                            <th className="px-6 py-4">Agency Name</th>
                            <th className="px-6 py-4">Performance Score</th>
                            <th className="px-6 py-4">Cases Closed</th>
                            <th className="px-6 py-4">Total Recovered</th>
                        </tr>
                    </thead>
                    <tbody>
                        {RANKING_DATA.map((dca, index) => (
                            <tr key={dca.name} className="border-b border-slate-800 hover:bg-slate-800/50">
                                <td className="px-6 py-4 font-bold text-white">#{index + 1}</td>
                                <td className="px-6 py-4">{dca.name}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-green-500" style={{ width: `${dca.score}%` }} />
                                        </div>
                                        <span className="text-white">{dca.score}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">{dca.cases}</td>
                                <td className="px-6 py-4 font-mono text-white">${dca.recovered.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
