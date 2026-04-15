import React from 'react';
import { 
  TrendingUp, 
  Users, 
  ChefHat, 
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Percent,
  Target,
  Zap,
  BarChart3,
  X,
  User,
  Phone,
  MapPin,
  CheckCircle2,
  Clock,
  ChevronLeft,
  ChevronRight,
  Banknote,
  Wallet,
  AlertTriangle,
  LayoutDashboard
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const kitchenDetails = [
  { 
    name: 'Koregaon Park Kitchen', 
    status: 'Active', 
    color: 'emerald',
    manager: 'Rahul Sharma',
    phone: '+91 98765 43210',
    address: 'North Main Road, Koregaon Park, Pune',
    revenue: '₹12,450',
    description: 'Premium cloud kitchen facility serving the high-end residential and commercial hub of Koregaon Park. Specializes in multi-cuisine delivery with state-of-the-art equipment.',
    platforms: ['Zomato', 'Swiggy', 'UberEats'],
    images: [
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556910602-3884ee022588?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800'
    ]
  },
  { 
    name: 'Baner Tech Hub', 
    status: 'Active', 
    color: 'emerald',
    manager: 'Priya Patel',
    phone: '+91 98765 43211',
    address: 'Baner Road, Near Balewadi High St, Pune',
    revenue: '₹8,920',
    description: 'Strategically located near the IT corridor, this kitchen handles high-volume lunch orders for corporate offices. Features optimized workflow for quick turnaround times.',
    platforms: ['Swiggy', 'Zomato'],
    images: [
      'https://images.unsplash.com/photo-1556910602-3884ee022588?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556910110-ad52744d7c1f?auto=format&fit=crop&q=80&w=800'
    ]
  },
  { 
    name: 'Viman Nagar Cloud', 
    status: 'Pending', 
    color: 'amber',
    manager: 'Amit Verma',
    phone: '+91 98765 43212',
    address: 'Symbiosis Road, Viman Nagar, Pune',
    revenue: '₹0',
    description: 'Upcoming facility designed to cater to the student population and airport transit zone. Currently undergoing final health and safety inspections.',
    platforms: ['Zomato'],
    images: [
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800'
    ]
  },
  { 
    name: 'Kothrud Central', 
    status: 'Paused', 
    color: 'slate',
    manager: 'Sneha Kulkarni',
    phone: '+91 98765 43213',
    address: 'Paud Road, Kothrud, Pune',
    revenue: '₹0',
    description: 'Centralized hub for traditional Maharashtrian cuisine. Temporarily closed for kitchen renovation and capacity expansion to meet growing demand.',
    platforms: ['Swiggy'],
    images: [
      'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556910110-ad52744d7c1f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?auto=format&fit=crop&q=80&w=800'
    ]
  },
];

const data = [
  { name: 'Mon', orders: 400, revenue: 62000 },
  { name: 'Tue', orders: 300, revenue: 54000 },
  { name: 'Wed', orders: 200, revenue: 78000 },
  { name: 'Thu', orders: 278, revenue: 65000 },
  { name: 'Fri', orders: 189, revenue: 82000 },
  { name: 'Sat', orders: 239, revenue: 94000 },
  { name: 'Sun', orders: 349, revenue: 65000 },
];

const stats = [
  { label: 'INVESTMENT', value: '₹5,00,000.00', icon: TrendingUp, color: 'blue' },
  { label: 'TOTAL DISBURSED', value: '₹4,80,000.00', icon: TrendingUp, color: 'blue' },
  { label: 'EXPECTED PAYBACK', value: '₹5,60,000.00', sub: 'ROLP: 16.67%', icon: Banknote, color: 'blue' },
  { label: 'NET ASSET POSITION', value: '₹80,000.00', sub: 'ROLP: 16.00%', icon: Wallet, color: 'blue' },
  { label: 'PAYMENT IN HAND', value: '₹1,250.00', icon: Clock, color: 'blue' },
  { label: 'MONTHLY ROI', value: '5.41%', sub: 'RECYCLE FACTOR: 2.57', icon: BarChart3, color: 'blue' },
  { label: 'AMOUNT RECEIVED', value: '₹4,45,000.00', sub: 'REPAYMENT RATE: 79.46%', icon: CheckCircle2, color: 'blue' },
  { label: 'NPA LOANS', value: '₹2,150.00', sub: 'OUTSTANDING | COUNT: 2 LOANS', icon: AlertTriangle, color: 'blue' },
  { label: 'PENDING PAYBACK', value: '₹1,15,000.00', icon: Clock, color: 'blue' },
  { label: 'NO. OF SIGNUPS', value: '1,245', icon: Users, color: 'orange' },
  { label: 'NO. OF KYC\'S DONE', value: '1,180', icon: CheckCircle2, color: 'orange' },
  { label: 'CUSTOMER COUNT', value: '850', icon: Users, color: 'blue' },
];

export function Dashboard() {
  const [viewingKitchen, setViewingKitchen] = React.useState<typeof kitchenDetails[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
          <LayoutDashboard className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500">Welcome back, Abhilash. Here's what's happening with your cloud kitchens today.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group bg-white p-7 rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all relative overflow-hidden flex flex-col justify-between min-h-[160px]"
          >
            {/* Subtle Accent Line */}
            <div className={cn(
              "absolute top-0 left-0 right-0 h-1.5 opacity-0 group-hover:opacity-100 transition-opacity",
              stat.color === 'blue' ? "bg-blue-500" : "bg-orange-500"
            )} />

            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{stat.label}</p>
                {stat.sub && (
                  <p className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">
                    {stat.sub}
                  </p>
                )}
              </div>
              <div className={cn(
                "w-10 h-10 rounded-2xl flex items-center justify-center transition-colors",
                stat.color === 'blue' ? "bg-blue-50 text-blue-500 group-hover:bg-blue-500 group-hover:text-white" : 
                "bg-orange-50 text-orange-500 group-hover:bg-orange-500 group-hover:text-white"
              )}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            
            <div className="mt-6">
              <p className="text-2xl font-black text-slate-900 tracking-tight group-hover:scale-[1.02] transition-transform origin-left">
                {stat.value}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs">Revenue Overview</h3>
              <p className="text-[10px] text-slate-400 font-bold mt-1">WEEKLY DASHBOARD TRACKING</p>
            </div>
            <select className="text-[11px] font-black uppercase tracking-wider border-none bg-slate-50 rounded-xl px-4 py-2 focus:ring-0 text-slate-500">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 12}} 
                  tickFormatter={(value) => `₹${value}`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`₹${value}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40">
          <div className="mb-8">
            <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs">Kitchen Status</h3>
            <p className="text-[10px] text-slate-400 font-bold mt-1">REAL-TIME OPERATIONAL HEALTH</p>
          </div>
          <div className="space-y-4">
            {kitchenDetails.map((kitchen) => (
              <div key={kitchen.name} className="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100 group hover:shadow-lg hover:shadow-slate-200/40 transition-all">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-3 h-3 rounded-full shadow-sm",
                    kitchen.color === 'emerald' ? "bg-emerald-500 shadow-emerald-200" :
                    kitchen.color === 'amber' ? "bg-amber-500 shadow-amber-200" : "bg-slate-400 shadow-slate-200"
                  )}></div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-slate-900 tracking-tight">{kitchen.name}</span>
                    <span className={cn(
                      "text-[9px] uppercase tracking-widest font-black mt-0.5",
                      kitchen.color === 'emerald' ? "text-emerald-600" :
                      kitchen.color === 'amber' ? "text-amber-600" : "text-slate-500"
                    )}>
                      {kitchen.status}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setViewingKitchen(kitchen);
                    setCurrentImageIndex(0);
                  }}
                  className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 hover:bg-emerald-600 hover:text-white rounded-xl transition-all opacity-0 group-hover:opacity-100 shadow-sm"
                >
                  View
                </button>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-2xl transition-all border border-dashed border-slate-200 hover:border-emerald-200">
            View all kitchens
          </button>
        </div>
      </div>
      <AnimatePresence>
        {viewingKitchen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewingKitchen(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="relative h-64 w-full overflow-hidden group/slider shrink-0">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={currentImageIndex}
                    src={viewingKitchen.images[currentImageIndex]} 
                    alt={viewingKitchen.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Slider Controls */}
                {viewingKitchen.images.length > 1 && (
                  <>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex((prev) => (prev - 1 + viewingKitchen.images.length) % viewingKitchen.images.length);
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-md hover:bg-white/40 rounded-xl transition-all opacity-0 group-hover/slider:opacity-100 text-white"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex((prev) => (prev + 1) % viewingKitchen.images.length);
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-md hover:bg-white/40 rounded-xl transition-all opacity-0 group-hover/slider:opacity-100 text-white"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                    
                    {/* Dots */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {viewingKitchen.images.map((_, idx) => (
                        <div 
                          key={idx}
                          className={cn(
                            "w-2 h-2 rounded-full transition-all",
                            idx === currentImageIndex ? "bg-white w-4" : "bg-white/40"
                          )}
                        />
                      ))}
                    </div>
                  </>
                )}

                <button 
                  onClick={() => setViewingKitchen(null)}
                  className="absolute top-4 right-4 p-2 bg-black/20 backdrop-blur-md hover:bg-black/40 rounded-xl transition-colors text-white"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="absolute bottom-6 left-8">
                  <span className={cn(
                    "text-xs uppercase tracking-widest font-black px-3 py-1 rounded-full",
                    viewingKitchen.color === 'emerald' ? "bg-emerald-500 text-white" :
                    viewingKitchen.color === 'amber' ? "bg-amber-500 text-white" : "bg-slate-500 text-white"
                  )}>
                    {viewingKitchen.status}
                  </span>
                </div>
              </div>

              <div className="p-8 overflow-y-auto custom-scrollbar">
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      viewingKitchen.color === 'emerald' ? "bg-emerald-100 text-emerald-600" :
                      viewingKitchen.color === 'amber' ? "bg-amber-100 text-amber-600" : "bg-slate-100 text-slate-600"
                    )}>
                      <ChefHat className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">{viewingKitchen.name}</h2>
                      <div className="flex items-center gap-2 text-slate-500 mt-1">
                        <MapPin className="w-4 h-4" />
                        {viewingKitchen.address}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Kitchen Description</h4>
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <p className="text-sm text-slate-600 leading-relaxed italic">
                          "{viewingKitchen.description}"
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Run By</p>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-emerald-500" />
                          <p className="text-sm font-bold text-slate-700">{viewingKitchen.manager}</p>
                        </div>
                      </div>
                      <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Contact</p>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-emerald-500" />
                          <p className="text-sm font-bold text-slate-700">{viewingKitchen.phone}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Operational Status</h4>
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <span className={cn(
                          "text-xs uppercase tracking-widest font-black px-3 py-1 rounded-full",
                          viewingKitchen.color === 'emerald' ? "bg-emerald-100 text-emerald-700" :
                          viewingKitchen.color === 'amber' ? "bg-amber-100 text-amber-700" : "bg-slate-200 text-slate-600"
                        )}>
                          {viewingKitchen.status}
                        </span>
                        <div className="text-right">
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Daily Revenue</p>
                          <p className="text-lg font-bold text-slate-900">{viewingKitchen.revenue}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Active Platforms</h4>
                      <div className="flex flex-wrap gap-2">
                        {viewingKitchen.platforms.map(p => (
                          <span key={p} className="flex items-center gap-1.5 text-xs font-bold bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-xl border border-emerald-100">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-100 flex justify-end">
                  <button 
                    onClick={() => setViewingKitchen(null)}
                    className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-colors shadow-xl shadow-slate-900/20"
                  >
                    Close Details
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
