import React from 'react';
import { 
  MessageSquare, 
  Plus, 
  Search, 
  Filter,
  User,
  Clock,
  CheckCircle2,
  HelpCircle,
  BookOpen,
  Users
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const queries = [
  { id: '1', user: 'Rahul S.', subject: 'FSSAI Renewal Process', status: 'open', category: 'Licensing', time: '2h ago' },
  { id: '2', user: 'Priya K.', subject: 'Vendor Payment Delay', status: 'resolved', category: 'Inventory', time: '5h ago' },
  { id: '3', user: 'Amit B.', subject: 'Zomato Integration Error', status: 'in-progress', category: 'Technical', time: '1d ago' },
  { id: '4', user: 'Suresh M.', subject: 'New Kitchen Setup Checklist', status: 'open', category: 'General', time: '2d ago' },
];

export function Community() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Community & Support</h1>
          <p className="text-slate-500">Connect with other kitchen owners and get expert help.</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20">
          <Plus className="w-5 h-5" />
          Raise New Query
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Knowledge Base</p>
            <p className="text-lg font-bold text-slate-900">120+ Articles</p>
          </div>
        </div>
        <Link to="/social-network" className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md hover:border-emerald-200 transition-all group">
          <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-all">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Active Members</p>
            <p className="text-lg font-bold text-slate-900">1,240</p>
          </div>
        </Link>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md hover:border-amber-200 transition-all cursor-pointer group">
          <div className="p-3 bg-amber-100 text-amber-600 rounded-xl group-hover:bg-amber-600 group-hover:text-white transition-all">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Avg. Response Time</p>
            <p className="text-lg font-bold text-slate-900">45 Minutes</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Recent Queries</h3>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search queries..."
                    className="pl-10 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 w-64"
                  />
                </div>
                <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-lg border border-slate-200">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="divide-y divide-slate-100">
              {queries.map((query, i) => (
                <motion.div 
                  key={query.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 hover:bg-slate-50/50 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md",
                          query.category === 'Licensing' ? "bg-blue-100 text-blue-700" :
                          query.category === 'Inventory' ? "bg-emerald-100 text-emerald-700" :
                          query.category === 'Technical' ? "bg-purple-100 text-purple-700" : "bg-slate-100 text-slate-700"
                        )}>
                          {query.category}
                        </span>
                        <h4 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{query.subject}</h4>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {query.user}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {query.time}</span>
                      </div>
                    </div>
                    <span className={cn(
                      "text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md",
                      query.status === 'open' ? "bg-red-100 text-red-700" :
                      query.status === 'resolved' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                    )}>
                      {query.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
              <button className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">View all queries</button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-900 p-8 rounded-3xl text-white relative overflow-hidden shadow-xl shadow-emerald-900/20">
            <div className="relative z-10">
              <BookOpen className="w-10 h-10 text-emerald-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Cloud Kitchen Guide 2026</h3>
              <p className="text-emerald-100/70 text-sm mb-6 leading-relaxed">Everything you need to know about starting and scaling your kitchen business.</p>
              <button className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-bold transition-colors shadow-lg shadow-emerald-500/20">
                Download PDF
              </button>
            </div>
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-emerald-800 rounded-full blur-3xl opacity-50"></div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">Quick Help</h3>
            <div className="space-y-2">
              {[
                'How to renew FSSAI?',
                'Best packaging vendors in Mumbai',
                'Zomato vs Swiggy commissions',
                'Kitchen layout optimization'
              ].map(text => (
                <button key={text} className="w-full text-left p-3 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors flex items-center justify-between group">
                  {text}
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChevronRight(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
