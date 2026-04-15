import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  FileWarning,
  Plus,
  Download,
  ExternalLink,
  X,
  Calendar,
  FileText,
  ChefHat,
  QrCode,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

import { initialLicenses, kitchens } from '../data/licenses';

export function Licensing() {
  const [licenseList, setLicenseList] = useState(initialLicenses);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [selectedLicense, setSelectedLicense] = useState<any>(null);
  const [selectedKitchen, setSelectedKitchen] = useState<string>(kitchens[0]);
  const [showQrModal, setShowQrModal] = useState<string | null>(null);
  
  const [newLicense, setNewLicense] = useState({
    name: '',
    kitchen: kitchens[0],
    applicationDate: new Date().toISOString().split('T')[0],
    expiryDate: '',
    description: '',
    status: 'pending' as const
  });

  const handleApplyLicense = (e: React.FormEvent) => {
    e.preventDefault();
    const license = {
      id: Math.random().toString(36).substr(2, 9),
      name: newLicense.name,
      status: newLicense.status,
      expiry: newLicense.expiryDate || 'N/A',
      description: newLicense.description,
      kitchen: newLicense.kitchen
    };
    setLicenseList([license, ...licenseList]);
    setIsModalOpen(false);
    setNewLicense({
      name: '',
      kitchen: kitchens[0],
      applicationDate: new Date().toISOString().split('T')[0],
      expiryDate: '',
      description: '',
      status: 'pending'
    });
  };

  const handleUpdateLicense = (e: React.FormEvent) => {
    e.preventDefault();
    setLicenseList(licenseList.map(l => l.id === selectedLicense.id ? selectedLicense : l));
    setIsEditModalOpen(false);
    setSelectedLicense(null);
  };

  const handleViewLicense = (license: any) => {
    setSelectedLicense({ ...license });
    setIsEditModalOpen(true);
  };

  const getKitchenCompliance = (kitchenName: string) => {
    const mandatory = [
      'FSSAI License',
      'GST Registration',
      'Trade License',
      'Health Trade License',
      'Fire NOC'
    ];
    
    return mandatory.map(name => {
      const existing = licenseList.find(l => (l.kitchen === kitchenName || l.kitchen === 'All Kitchens') && l.name === name);
      return {
        name,
        status: existing ? existing.status : 'required',
        expiry: existing ? existing.expiry : 'N/A'
      };
    });
  };

  const currentKitchenCompliance = getKitchenCompliance(selectedKitchen);

  const stats = [
    { label: 'Active', count: currentKitchenCompliance.filter(l => l.status === 'active').length, icon: CheckCircle2, color: 'emerald' },
    { label: 'Pending', count: currentKitchenCompliance.filter(l => l.status === 'pending').length, icon: Clock, color: 'amber' },
    { label: 'Expired', count: currentKitchenCompliance.filter(l => l.status === 'expired').length, icon: AlertTriangle, color: 'red' },
    { label: 'Required', count: currentKitchenCompliance.filter(l => l.status === 'required').length, icon: FileWarning, color: 'slate' },
  ];

  const filteredLicenses = statusFilter 
    ? licenseList.filter(l => l.status === statusFilter.toLowerCase())
    : licenseList;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Licensing & Compliance</h1>
          <p className="text-slate-500">Track and manage mandatory licenses for your cloud kitchens.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20"
        >
          <Plus className="w-5 h-5" />
          Apply for New License
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <button 
            key={stat.label} 
            onClick={() => setStatusFilter(statusFilter === stat.label ? null : stat.label)}
            className={cn(
              "bg-white p-6 rounded-2xl border transition-all text-left group",
              statusFilter === stat.label 
                ? "border-emerald-500 ring-4 ring-emerald-500/10 shadow-md" 
                : "border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md"
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "p-3 rounded-xl transition-colors",
                stat.color === 'emerald' ? (statusFilter === stat.label ? "bg-emerald-600 text-white" : "bg-emerald-100 text-emerald-600") :
                stat.color === 'amber' ? (statusFilter === stat.label ? "bg-amber-600 text-white" : "bg-amber-100 text-amber-600") :
                stat.color === 'red' ? (statusFilter === stat.label ? "bg-red-600 text-white" : "bg-red-100 text-red-600") : 
                (statusFilter === stat.label ? "bg-slate-600 text-white" : "bg-slate-100 text-slate-600")
              )}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.count}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Kitchen List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs mb-4">Select Kitchen</h3>
          <div className="space-y-3">
            {kitchens.map((kitchen) => (
              <button
                key={kitchen}
                onClick={() => setSelectedKitchen(kitchen)}
                className={cn(
                  "w-full flex items-center justify-between p-4 rounded-2xl border transition-all text-left",
                  selectedKitchen === kitchen 
                    ? "bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/20" 
                    : "bg-white border-slate-100 text-slate-600 hover:border-emerald-200 hover:bg-emerald-50/50"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    selectedKitchen === kitchen ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                  )}>
                    <ChefHat className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold">{kitchen}</span>
                </div>
                {selectedKitchen === kitchen && <CheckCircle2 className="w-4 h-4" />}
              </button>
            ))}
          </div>
        </div>

        {/* Compliance Data */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs">License Portfolio</h3>
                  {statusFilter && (
                    <span className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full">
                      {statusFilter}
                      <button onClick={() => setStatusFilter(null)} className="hover:text-emerald-900">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 font-bold mt-1">{selectedKitchen.toUpperCase()} STATUS</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-all">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {(() => {
                const filtered = currentKitchenCompliance
                  .filter(item => !statusFilter || item.status === statusFilter.toLowerCase());
                
                if (filtered.length === 0) {
                  return (
                    <div className="py-12 text-center bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                      <FileWarning className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                      <p className="text-sm font-bold text-slate-500">No {statusFilter} licenses found for this kitchen.</p>
                      <button 
                        onClick={() => setStatusFilter(null)}
                        className="mt-2 text-[10px] font-black uppercase tracking-widest text-emerald-600 hover:underline"
                      >
                        Clear Filter
                      </button>
                    </div>
                  );
                }

                return filtered.map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-5 bg-slate-50/50 rounded-2xl border border-slate-100 group hover:bg-white hover:shadow-lg hover:shadow-slate-200/40 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center",
                        item.status === 'active' ? "bg-emerald-100 text-emerald-600" :
                        item.status === 'pending' ? "bg-amber-100 text-amber-600" :
                        item.status === 'expired' ? "bg-red-100 text-red-600" : "bg-slate-200 text-slate-400"
                      )}>
                        {item.status === 'active' ? <CheckCircle2 className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                      </div>
                      <div>
                        <p className="text-base font-black text-slate-900 tracking-tight">{item.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Expiry: {item.expiry}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {item.status === 'expired' && (
                        <a 
                          href={licenseList.find(l => l.name === item.name)?.renewalUrl || '#'} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
                        >
                          <Zap className="w-3 h-3" />
                          Renew Now
                        </a>
                      )}
                      <span className={cn(
                        "text-[10px] uppercase tracking-widest font-black px-3 py-1.5 rounded-xl",
                        item.status === 'active' ? "bg-emerald-100 text-emerald-700" :
                        item.status === 'pending' ? "bg-amber-100 text-amber-700" :
                        item.status === 'expired' ? "bg-red-100 text-red-700" : "bg-slate-200 text-slate-600"
                      )}>
                        {item.status === 'active' ? 'Verified' : item.status}
                      </span>
                      <button 
                        onClick={() => {
                          const license = licenseList.find(l => (l.kitchen === selectedKitchen || l.kitchen === 'All Kitchens') && l.name === item.name);
                          if (license) {
                            handleViewLicense(license);
                          } else {
                            setNewLicense({
                              ...newLicense,
                              name: item.name,
                              kitchen: selectedKitchen
                            });
                            setIsModalOpen(true);
                          }
                        }}
                        className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>

          {/* Document Vault */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs">Document Vault</h3>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Secure Storage</span>
            </div>
            <div className="space-y-4">
              {licenseList.filter(l => l.kitchen === selectedKitchen || l.kitchen === 'All Kitchens').map((license) => (
                <div key={license.id} className="group flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 border border-slate-100 hover:bg-white hover:shadow-lg hover:shadow-slate-200/40 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-emerald-600 transition-colors">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">{license.name}</p>
                      <p className="text-[10px] text-slate-400">Verified PDF • 2.4 MB</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setShowQrModal(license.name)}
                      className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                      title="Generate Inspector QR"
                    >
                      <QrCode className="w-4 h-4" />
                    </button>
                    <a 
                      href={license.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                      title="Download PDF"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                All documents are encrypted and audit-ready
              </p>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showQrModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowQrModal(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[2.5rem] shadow-2xl overflow-hidden p-8 text-center"
            >
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <QrCode className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Inspector QR Code</h3>
              <p className="text-sm text-slate-500 mb-8">
                Place this QR code physically in the <strong>{selectedKitchen}</strong> for health inspectors to verify the <strong>{showQrModal}</strong> instantly.
              </p>
              
              <div className="aspect-square w-full max-w-[200px] mx-auto bg-slate-50 rounded-3xl border-4 border-white shadow-inner flex items-center justify-center mb-8 relative overflow-hidden">
                {/* Simulated QR Code with CSS */}
                <div className="w-full h-full p-4 grid grid-cols-4 grid-rows-4 gap-1 opacity-20">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className={cn("rounded-sm", Math.random() > 0.5 ? "bg-slate-900" : "bg-transparent")} />
                  ))}
                </div>
                <QrCode className="w-24 h-24 text-slate-900 absolute" />
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setShowQrModal(null)}
                  className="flex-1 px-4 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                >
                  Close
                </button>
                <button 
                  className="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Print QR
                </button>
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
                <h2 className="text-xl font-bold text-slate-900">Apply for New License</h2>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleApplyLicense} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">License Name</label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        required
                        type="text"
                        value={newLicense.name}
                        onChange={e => setNewLicense({...newLicense, name: e.target.value})}
                        placeholder="e.g. FSSAI License, Trade License"
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Select Kitchen</label>
                    <div className="relative">
                      <ChefHat className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <select 
                        value={newLicense.kitchen}
                        onChange={e => setNewLicense({...newLicense, kitchen: e.target.value})}
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none"
                      >
                        {kitchens.map(k => (
                          <option key={k} value={k}>{k}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Application Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          required
                          type="date"
                          value={newLicense.applicationDate}
                          onChange={e => setNewLicense({...newLicense, applicationDate: e.target.value})}
                          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Expected Expiry</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="date"
                          value={newLicense.expiryDate}
                          onChange={e => setNewLicense({...newLicense, expiryDate: e.target.value})}
                          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Description / Notes</label>
                    <textarea 
                      rows={3}
                      value={newLicense.description}
                      onChange={e => setNewLicense({...newLicense, description: e.target.value})}
                      placeholder="Briefly describe the purpose of this license..."
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 resize-none"
                    />
                  </div>

                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 shrink-0">
                        <Plus className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-emerald-900">Document Upload</p>
                        <p className="text-xs text-emerald-700">Upload application receipts or draft documents (PDF, JPG up to 5MB).</p>
                        <button type="button" className="mt-2 text-xs font-bold text-emerald-600 hover:text-emerald-700">
                          Select Files
                        </button>
                      </div>
                    </div>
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
                    Submit Application
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

        {isEditModalOpen && selectedLicense && (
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
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                    <ChefHat className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">License Details</h2>
                    <p className="text-xs text-slate-500">{selectedLicense.kitchen}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsEditModalOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleUpdateLicense} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
                <div className="space-y-6">
                  {/* Portfolio Section */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Kitchen Compliance Portfolio</label>
                    <div className="grid grid-cols-1 gap-3">
                      {getKitchenCompliance(selectedLicense.kitchen).map((item) => (
                        <div key={item.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-200">
                          <div className="flex items-center gap-3">
                            <div className={cn(
                              "w-8 h-8 rounded-lg flex items-center justify-center",
                              item.status === 'active' ? "bg-emerald-100 text-emerald-600" :
                              item.status === 'pending' ? "bg-amber-100 text-amber-600" :
                              item.status === 'expired' ? "bg-red-100 text-red-600" : "bg-slate-200 text-slate-400"
                            )}>
                              {item.status === 'active' ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">{item.name}</p>
                              <p className="text-[10px] text-slate-500">Expiry: {item.expiry}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={cn(
                              "text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md",
                              item.status === 'active' ? "bg-emerald-100 text-emerald-700" :
                              item.status === 'pending' ? "bg-amber-100 text-amber-700" :
                              item.status === 'expired' ? "bg-red-100 text-red-700" : "bg-slate-200 text-slate-600"
                            )}>
                              {item.status === 'active' ? 'Done' : item.status === 'pending' ? 'Pending' : item.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="h-px bg-slate-100" />

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Edit Selected License: {selectedLicense.name}</label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          required
                          type="text"
                          value={selectedLicense.name}
                          onChange={e => setSelectedLicense({...selectedLicense, name: e.target.value})}
                          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status</label>
                        <select 
                          value={selectedLicense.status}
                          onChange={e => setSelectedLicense({...selectedLicense, status: e.target.value})}
                          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        >
                          <option value="active">Done / Completed</option>
                          <option value="pending">Pending</option>
                          <option value="expired">Expired</option>
                          <option value="required">Required</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Expiry Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input 
                            type="text"
                            value={selectedLicense.expiry}
                            onChange={e => setSelectedLicense({...selectedLicense, expiry: e.target.value})}
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Description</label>
                      <textarea 
                        rows={2}
                        value={selectedLicense.description}
                        onChange={e => setSelectedLicense({...selectedLicense, description: e.target.value})}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 resize-none"
                      />
                    </div>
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
