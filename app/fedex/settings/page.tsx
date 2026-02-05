import { Save } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="p-8 max-w-4xl">
            <h1 className="text-3xl font-bold text-white mb-8">System Settings</h1>

            <div className="space-y-8">
                {/* Notification Settings */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h2 className="text-xl font-semibold text-white mb-4">Notifications</h2>
                    <div className="space-y-4">
                        <label className="flex items-center gap-3 text-slate-300">
                            <input type="checkbox" defaultChecked className="size-4 bg-slate-800 border-slate-700 rounded text-orange-500 focus:ring-orange-500" />
                            Email alerts for high-priority escalations
                        </label>
                        <label className="flex items-center gap-3 text-slate-300">
                            <input type="checkbox" defaultChecked className="size-4 bg-slate-800 border-slate-700 rounded text-orange-500 focus:ring-orange-500" />
                            Daily summary report
                        </label>
                    </div>
                </div>

                {/* AI Configuration (Dummy) */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h2 className="text-xl font-semibold text-white mb-4">AI Model Configuration</h2>
                    <div className="grid gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Allocation Model Sensitivity</label>
                            <input type="range" className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-orange-500" />
                            <div className="flex justify-between text-xs text-slate-500 mt-1">
                                <span>Conservative (Proven DCAs)</span>
                                <span>Aggressive (Beta DCAs)</span>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Auto-Approval Threshold ($)</label>
                            <input type="number" defaultValue="500" className="bg-slate-950 border border-slate-800 text-white text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block w-full p-2.5" />
                        </div>
                    </div>
                </div>

                <button className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl font-bold transition-colors">
                    <Save size={18} /> Save Changes
                </button>
            </div>
        </div>
    );
}
