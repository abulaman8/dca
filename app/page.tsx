import Link from "next/link";
import { Shield, Building2, User, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            FedEx <span className="text-orange-500">SmartRecover</span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto">
            The next-generation intelligent debt collection and recovery platform.
            Select your role to explore the prototype.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* FedEx Card */}
          <Link
            href="/fedex"
            className="group relative overflow-hidden rounded-2xl bg-white/5 p-8 hover:bg-white/10 transition-all border border-white/10 hover:border-orange-500/50"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Shield size={120} />
            </div>
            <div className="relative z-10">
              <div className="size-12 rounded-full bg-orange-500/20 flex items-center justify-center mb-6 text-orange-500">
                <Shield size={24} />
              </div>
              <h2 className="text-2xl font-semibold text-white mb-2">FedEx Enterprise</h2>
              <p className="text-slate-400 mb-6">
                Central command center. Monitor DCAs, approve discounts, and view AI insights.
              </p>
              <div className="flex items-center text-orange-400 font-medium group-hover:translate-x-1 transition-transform">
                Enter Portal <ArrowRight className="ml-2" size={16} />
              </div>
            </div>
          </Link>

          {/* DCA Card */}
          <Link
            href="/dca"
            className="group relative overflow-hidden rounded-2xl bg-white/5 p-8 hover:bg-white/10 transition-all border border-white/10 hover:border-purple-500/50"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Building2 size={120} />
            </div>
            <div className="relative z-10">
              <div className="size-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-6 text-purple-500">
                <Building2 size={24} />
              </div>
              <h2 className="text-2xl font-semibold text-white mb-2">DCA Partner</h2>
              <p className="text-slate-400 mb-6">
                Agency workspace. Manage assigned tickets, update status, and track recovery.
              </p>
              <div className="flex items-center text-purple-400 font-medium group-hover:translate-x-1 transition-transform">
                Enter Portal <ArrowRight className="ml-2" size={16} />
              </div>
            </div>
          </Link>

          {/* Customer Card */}
          <Link
            href="/customer"
            className="group relative overflow-hidden rounded-2xl bg-white/5 p-8 hover:bg-white/10 transition-all border border-white/10 hover:border-blue-500/50"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <User size={120} />
            </div>
            <div className="relative z-10">
              <div className="size-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-6 text-blue-500">
                <User size={24} />
              </div>
              <h2 className="text-2xl font-semibold text-white mb-2">Customer</h2>
              <p className="text-slate-400 mb-6">
                Self-service portal. View outstanding invoices, chat with support, and pay securely.
              </p>
              <div className="flex items-center text-blue-400 font-medium group-hover:translate-x-1 transition-transform">
                Enter Portal <ArrowRight className="ml-2" size={16} />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
