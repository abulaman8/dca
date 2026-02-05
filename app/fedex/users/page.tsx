import { User, Shield, Building2 } from "lucide-react";
import { MOCK_USERS } from "@/lib/mock-data";

export default function UserManagement() {
    const allUsers = MOCK_USERS;

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-6">User Management</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allUsers.map((user) => (
                    <div key={user.id} className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex items-start gap-4 hover:border-slate-700 transition-colors">
                        <div className={`p-3 rounded-full 
              ${user.role === 'FEDEX_ADMIN' ? 'bg-orange-500/20 text-orange-500' : ''}
              ${user.role === 'DCA_AGENT' ? 'bg-purple-500/20 text-purple-500' : ''}
              ${user.role === 'CUSTOMER_CONTACT' ? 'bg-blue-500/20 text-blue-500' : ''}
            `}>
                            {user.role === 'FEDEX_ADMIN' && <Shield size={20} />}
                            {user.role === 'DCA_AGENT' && <Building2 size={20} />}
                            {user.role === 'CUSTOMER_CONTACT' && <User size={20} />}
                        </div>
                        <div>
                            <h3 className="font-bold text-white text-lg">{user.name}</h3>
                            <p className="text-slate-400 text-sm mb-1">{user.email}</p>
                            <div className="inline-block px-2 py-0.5 rounded text-xs font-mono bg-slate-950 text-slate-500 border border-slate-800">
                                {user.role}
                            </div>
                        </div>
                    </div>
                ))}

                {/* Add New User Placeholder */}
                <button className="border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-500 hover:text-slate-300 hover:border-slate-600 transition-colors min-h-[140px]">
                    <User size={32} className="mb-2 opacity-50" />
                    <span className="font-medium">Add New User</span>
                </button>
            </div>
        </div>
    );
}
