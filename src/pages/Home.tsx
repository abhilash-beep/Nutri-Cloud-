import React from 'react';
import { LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';

export function Home() {
  return (
    <div className="min-h-full bg-white flex items-center justify-center p-12">
      <div className="max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="w-24 h-24 bg-emerald-100 rounded-[32px] flex items-center justify-center mx-auto mb-8">
            <LayoutDashboard className="w-12 h-12 text-emerald-600" />
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-4">
            Welcome to Nutri Operations
          </h1>
          <p className="text-lg text-slate-500 font-medium leading-relaxed">
            Select a module from the sidebar to begin managing your kitchen operations
            and dashboard metrics.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 gap-4 opacity-40 grayscale">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-slate-50 rounded-3xl border border-slate-100 border-dashed" />
          ))}
        </div>
      </div>
    </div>
  );
}
