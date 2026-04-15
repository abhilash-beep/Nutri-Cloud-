import React, { useState } from 'react';
import { 
  ChefHat, 
  MapPin, 
  Clock, 
  Smartphone,
  Plus,
  CheckCircle2,
  XCircle,
  User,
  Phone,
  X,
  ChevronLeft,
  ChevronRight,
  Edit,
  Trash2,
  Image as ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const initialKitchens = [
  { 
    id: '1', 
    name: 'Koregaon Park Kitchen', 
    address: 'North Main Road, Koregaon Park, Pune',
    manager: 'Rahul Sharma',
    phone: '+91 98765 43210',
    status: 'active',
    connected: ['Zomato', 'Swiggy', 'UberEats'],
    pending: ['ONDC'],
    orders: 45,
    revenue: '₹1,200',
    description: 'Premium cloud kitchen facility serving the high-end residential and commercial hub of Koregaon Park. Specializes in multi-cuisine delivery with state-of-the-art equipment.',
    images: [
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556910602-3884ee022588?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800'
    ]
  },
  { 
    id: '2', 
    name: 'Baner Tech Hub', 
    address: 'Baner Road, Near Balewadi High St, Pune',
    manager: 'Priya Patel',
    phone: '+91 98765 43211',
    status: 'active',
    connected: ['Swiggy', 'Zomato'],
    pending: ['UberEats', 'Magicpin'],
    orders: 32,
    revenue: '₹850',
    description: 'Strategically located near the IT corridor, this kitchen handles high-volume lunch orders for corporate offices. Features optimized workflow for quick turnaround times.',
    images: [
      'https://images.unsplash.com/photo-1556910602-3884ee022588?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556910110-ad52744d7c1f?auto=format&fit=crop&q=80&w=800'
    ]
  },
  { 
    id: '3', 
    name: 'Viman Nagar Cloud', 
    address: 'Symbiosis Road, Viman Nagar, Pune',
    manager: 'Amit Verma',
    phone: '+91 98765 43212',
    status: 'pending',
    connected: ['Zomato'],
    pending: ['Swiggy', 'ONDC'],
    orders: 0,
    revenue: '₹0',
    description: 'Upcoming facility designed to cater to the student population and airport transit zone. Currently undergoing final health and safety inspections.',
    images: [
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800'
    ]
  },
  { 
    id: '4', 
    name: 'Kothrud Central', 
    address: 'Paud Road, Kothrud, Pune',
    manager: 'Sneha Kulkarni',
    phone: '+91 98765 43213',
    status: 'paused',
    connected: ['Swiggy'],
    pending: ['Zomato'],
    orders: 0,
    revenue: '₹0',
    description: 'Centralized hub for traditional Maharashtrian cuisine. Temporarily closed for kitchen renovation and capacity expansion to meet growing demand.',
    images: [
      'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556910110-ad52744d7c1f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?auto=format&fit=crop&q=80&w=800'
    ]
  },
];

export function Kitchens() {
  const [kitchenList, setKitchenList] = useState(initialKitchens);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [viewingKitchen, setViewingKitchen] = useState<typeof initialKitchens[0] | null>(null);
  const [editingKitchen, setEditingKitchen] = useState<typeof initialKitchens[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [newKitchen, setNewKitchen] = useState({
    name: '',
    address: '',
    manager: '',
    phone: '',
    status: 'pending' as const,
    connected: [] as string[],
    pending: [] as string[],
    orders: 0,
    revenue: '₹0',
    description: '',
    images: [] as string[]
  });

  const platforms = ['Zomato', 'Swiggy', 'UberEats', 'ONDC', 'Magicpin'];

  const handleTogglePlatform = (platform: string, type: 'connected' | 'pending') => {
    const list = newKitchen[type];
    const newList = list.includes(platform) 
      ? list.filter(p => p !== platform) 
      : [...list, platform];
    
    // If adding to connected, remove from pending and vice versa
    const otherType = type === 'connected' ? 'pending' : 'connected';
    const otherList = newKitchen[otherType].filter(p => p !== platform);

    setNewKitchen({
      ...newKitchen,
      [type]: newList,
      [otherType]: otherList
    });
  };

  const handleAddKitchen = (e: React.FormEvent) => {
    e.preventDefault();
    const kitchen = {
      ...newKitchen,
      id: Math.random().toString(36).substr(2, 9),
    };
    setKitchenList([kitchen, ...kitchenList]);
    setIsModalOpen(false);
    setNewKitchen({
      name: '',
      address: '',
      manager: '',
      phone: '',
      status: 'pending',
      connected: [],
      pending: [],
      orders: 0,
      revenue: '₹0',
      description: '',
      images: []
    });
  };

  const handleUpdateKitchen = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingKitchen) return;
    
    setKitchenList(prev => prev.map(k => k.id === editingKitchen.id ? editingKitchen : k));
    setIsEditModalOpen(false);
    setEditingKitchen(null);
  };

  const handleRemovePhoto = (index: number) => {
    if (!editingKitchen) return;
    const newImages = [...editingKitchen.images];
    newImages.splice(index, 1);
    setEditingKitchen({ ...editingKitchen, images: newImages });
  };

  const handleAddPhoto = () => {
    if (!editingKitchen) return;
    const url = prompt('Enter image URL:');
    if (url) {
      setEditingKitchen({ ...editingKitchen, images: [...editingKitchen.images, url] });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Kitchen Management</h1>
          <p className="text-slate-500">Monitor active kitchens and track platform connections.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20"
        >
          <Plus className="w-5 h-5" />
          Add New Kitchen
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kitchenList.map((kitchen, i) => (
          <motion.div
            key={kitchen.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
          >
            <div className="p-6 flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
                  <ChefHat className="w-6 h-6" />
                </div>
                <span className={cn(
                  "text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md",
                  kitchen.status === 'active' ? "bg-emerald-100 text-emerald-700" :
                  kitchen.status === 'pending' ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-600"
                )}>
                  {kitchen.status}
                </span>
              </div>
              
              <h3 className="font-bold text-slate-900 text-lg">{kitchen.name}</h3>
              <div className="flex items-center gap-1 text-slate-500 text-sm mt-1">
                <MapPin className="w-3 h-3" />
                {kitchen.address}
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <User className="w-3 h-3 text-emerald-500" />
                  <span className="font-medium">Manager:</span> {kitchen.manager}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Phone className="w-3 h-3 text-emerald-500" />
                  {kitchen.phone}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-2">Connected Platforms</p>
                  <div className="flex flex-wrap gap-2">
                    {kitchen.connected.length > 0 ? kitchen.connected.map(p => (
                      <span key={p} className="flex items-center gap-1 text-xs font-medium bg-emerald-50 text-emerald-700 px-2 py-1 rounded-lg border border-emerald-100">
                        <CheckCircle2 className="w-3 h-3" />
                        {p}
                      </span>
                    )) : (
                      <span className="text-xs text-slate-400 italic">No platforms connected yet</span>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-2">Pending Connections</p>
                  <div className="flex flex-wrap gap-2">
                    {kitchen.pending.map(p => (
                      <span key={p} className="flex items-center gap-1 text-xs font-medium bg-amber-50 text-amber-700 px-2 py-1 rounded-lg border border-amber-100">
                        <Clock className="w-3 h-3" />
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <div className="flex gap-4">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Orders</p>
                  <p className="text-sm font-bold text-slate-700">{kitchen.orders}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Revenue</p>
                  <p className="text-sm font-bold text-slate-700">{kitchen.revenue}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setEditingKitchen(kitchen);
                    setIsEditModalOpen(true);
                  }}
                  className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                  title="Edit Kitchen"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => {
                    setViewingKitchen(kitchen);
                    setCurrentImageIndex(0);
                  }}
                  className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 hover:bg-emerald-600 hover:text-white border border-emerald-200 rounded-xl transition-all"
                >
                  View
                </button>
              </div>
            </div>
          </motion.div>
        ))}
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
                    viewingKitchen.status === 'active' ? "bg-emerald-500 text-white" :
                    viewingKitchen.status === 'pending' ? "bg-amber-500 text-white" : "bg-slate-500 text-white"
                  )}>
                    {viewingKitchen.status}
                  </span>
                </div>
              </div>

              <div className="p-8 overflow-y-auto custom-scrollbar">
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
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
                          "{viewingKitchen.description || 'No description provided for this facility.'}"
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
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Operational Metrics</h4>
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="flex flex-col">
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Orders</p>
                          <p className="text-lg font-bold text-slate-900">{viewingKitchen.orders}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Daily Revenue</p>
                          <p className="text-lg font-bold text-slate-900">{viewingKitchen.revenue}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Platform Ecosystem</h4>
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {viewingKitchen.connected.map(p => (
                            <span key={p} className="flex items-center gap-1.5 text-xs font-bold bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-xl border border-emerald-100">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {p}
                            </span>
                          ))}
                          {viewingKitchen.pending.map(p => (
                            <span key={p} className="flex items-center gap-1.5 text-xs font-bold bg-amber-50 text-amber-700 px-3 py-1.5 rounded-xl border border-amber-100">
                              <Clock className="w-3.5 h-3.5" />
                              {p}
                            </span>
                          ))}
                        </div>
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

        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Add New Kitchen</h2>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleAddKitchen} className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kitchen Name</label>
                    <input 
                      required
                      type="text"
                      value={newKitchen.name}
                      onChange={e => setNewKitchen({...newKitchen, name: e.target.value})}
                      placeholder="e.g. Baner Tech Hub"
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Manager Name</label>
                    <input 
                      required
                      type="text"
                      value={newKitchen.manager}
                      onChange={e => setNewKitchen({...newKitchen, manager: e.target.value})}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Address</label>
                  <input 
                    required
                    type="text"
                    value={newKitchen.address}
                    onChange={e => setNewKitchen({...newKitchen, address: e.target.value})}
                    placeholder="e.g. North Main Road, Pune"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Contact Phone</label>
                    <input 
                      required
                      type="tel"
                      value={newKitchen.phone}
                      onChange={e => setNewKitchen({...newKitchen, phone: e.target.value})}
                      placeholder="+91 00000 00000"
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Initial Status</label>
                    <select 
                      value={newKitchen.status}
                      onChange={e => setNewKitchen({...newKitchen, status: e.target.value as any})}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="paused">Paused</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Platform Connections</label>
                  <div className="grid grid-cols-1 gap-4">
                    {platforms.map(platform => (
                      <div key={platform} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                        <span className="text-sm font-medium text-slate-700">{platform}</span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleTogglePlatform(platform, 'connected')}
                            className={cn(
                              "px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all",
                              newKitchen.connected.includes(platform)
                                ? "bg-emerald-600 text-white"
                                : "bg-white text-slate-400 border border-slate-200 hover:bg-emerald-50 hover:text-emerald-600"
                            )}
                          >
                            Connected
                          </button>
                          <button
                            type="button"
                            onClick={() => handleTogglePlatform(platform, 'pending')}
                            className={cn(
                              "px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all",
                              newKitchen.pending.includes(platform)
                                ? "bg-amber-500 text-white"
                                : "bg-white text-slate-400 border border-slate-200 hover:bg-amber-50 hover:text-amber-600"
                            )}
                          >
                            Pending
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Initial Orders</label>
                    <input 
                      type="number"
                      value={newKitchen.orders}
                      onChange={e => setNewKitchen({...newKitchen, orders: parseInt(e.target.value) || 0})}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Initial Revenue</label>
                    <input 
                      type="text"
                      value={newKitchen.revenue}
                      onChange={e => setNewKitchen({...newKitchen, revenue: e.target.value})}
                      placeholder="e.g. $1,200"
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20"
                  >
                    Create Kitchen
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

        {isEditModalOpen && editingKitchen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Edit Kitchen</h2>
                <button 
                  onClick={() => setIsEditModalOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleUpdateKitchen} className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kitchen Name</label>
                    <input 
                      required
                      type="text"
                      value={editingKitchen.name}
                      onChange={e => setEditingKitchen({...editingKitchen, name: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Manager Name</label>
                    <input 
                      required
                      type="text"
                      value={editingKitchen.manager}
                      onChange={e => setEditingKitchen({...editingKitchen, manager: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Address</label>
                  <input 
                    required
                    type="text"
                    value={editingKitchen.address}
                    onChange={e => setEditingKitchen({...editingKitchen, address: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Contact Phone</label>
                    <input 
                      required
                      type="tel"
                      value={editingKitchen.phone}
                      onChange={e => setEditingKitchen({...editingKitchen, phone: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status</label>
                    <select 
                      value={editingKitchen.status}
                      onChange={e => setEditingKitchen({...editingKitchen, status: e.target.value as any})}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="paused">Paused</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Description</label>
                  <textarea 
                    value={editingKitchen.description}
                    onChange={e => setEditingKitchen({...editingKitchen, description: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 resize-none"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kitchen Photos</label>
                    <button 
                      type="button"
                      onClick={handleAddPhoto}
                      className="text-[10px] font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      Add Photo URL
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {editingKitchen.images.map((img, idx) => (
                      <div key={idx} className="relative group aspect-square rounded-xl overflow-hidden border border-slate-200">
                        <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <button 
                          type="button"
                          onClick={() => handleRemovePhoto(idx)}
                          className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    <button 
                      type="button"
                      onClick={handleAddPhoto}
                      className="aspect-square rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-1 text-slate-400 hover:border-emerald-500 hover:text-emerald-500 transition-all"
                    >
                      <ImageIcon className="w-5 h-5" />
                      <span className="text-[10px] font-bold">Add New</span>
                    </button>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="flex-1 px-4 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
