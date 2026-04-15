import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Bell, 
  Home as HomeIcon, 
  LogOut,
  Activity, 
  ShieldCheck, 
  CookingPot, 
  Compass, 
  Search,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Share2,
  LayoutDashboard,
  BadgeCheck
} from 'lucide-react';
import { AIChatBot } from './AIChatBot';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const navItems = [
  { icon: LayoutDashboard, label: 'DASHBOARD', path: '/dashboard' },
  { icon: BadgeCheck, label: 'LICENSING', path: '/licensing' },
  { icon: CookingPot, label: 'KITCHENS', path: '/kitchens' },
  { icon: Compass, label: 'MAP VIEW', path: '/map' },
  { icon: Share2, label: 'SOCIAL NETWORK', path: '/social-network' },
];

import { initialLicenses } from '../data/licenses';

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [alertThreshold, setAlertThreshold] = React.useState(90); // Default 90 days

  const notifications = React.useMemo(() => {
    const staticNotifications = [
      { id: 's1', title: 'New Order', message: 'Koregaon Park received a new order #4521', time: '2 min ago', type: 'order' },
      { id: 's2', title: 'Inventory Alert', message: 'Low stock on Packaging Material in Baner', time: '15 min ago', type: 'inventory' },
    ];

    const licenseAlerts = initialLicenses
      .filter(l => l.expiry !== 'N/A' && l.status !== 'expired')
      .map(l => {
        const expiryDate = new Date(l.expiry);
        const today = new Date();
        const diffTime = expiryDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= alertThreshold && diffDays > 0) {
          return {
            id: `l-${l.id}`,
            title: 'License Expiry Alert',
            message: `${l.name} for ${l.kitchen} expires in ${diffDays} days`,
            time: diffDays <= 30 ? 'Urgent' : 'Upcoming',
            type: 'license',
            days: diffDays
          };
        }
        return null;
      })
      .filter(Boolean) as any[];

    const expiredAlerts = initialLicenses
      .filter(l => l.status === 'expired')
      .map(l => ({
        id: `e-${l.id}`,
        title: 'License Expired',
        message: `${l.name} for ${l.kitchen} has expired!`,
        time: 'Critical',
        type: 'license-expired'
      }));

    return [...expiredAlerts, ...licenseAlerts, ...staticNotifications];
  }, [alertThreshold]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-6 md:px-12 sticky top-0 z-50">
        <div className="flex items-center gap-4 md:gap-8">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 text-slate-500 hover:bg-slate-50 rounded-xl lg:hidden"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-emerald-600/20 group-hover:scale-105 transition-transform">
              N
            </div>
            <span className="font-black text-xl text-slate-900 tracking-tighter">NUTRI</span>
          </Link>
        </div>
        
        <div className="flex items-center gap-2 md:gap-6">
          <div className="flex items-center gap-1 md:gap-2 relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className={cn(
                "p-2.5 rounded-xl transition-all relative",
                showNotifications ? "bg-emerald-50 text-emerald-600" : "text-slate-400 hover:text-emerald-600 hover:bg-emerald-50"
              )}
            >
              <Bell className="w-5 h-5" />
              {notifications.length > 0 && (
                <span className="absolute top-2 right-2 w-4 h-4 bg-emerald-500 text-white text-[8px] font-black flex items-center justify-center rounded-full border-2 border-white">
                  {notifications.length}
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowNotifications(false)}
                    className="fixed inset-0 z-40"
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-slate-50 flex items-center justify-between">
                      <h4 className="font-bold text-sm text-slate-900">Notifications</h4>
                      <div className="flex items-center gap-2">
                        <select 
                          value={alertThreshold}
                          onChange={(e) => setAlertThreshold(Number(e.target.value))}
                          className="text-[9px] font-black uppercase tracking-wider border-none bg-slate-50 rounded-lg px-2 py-1 focus:ring-0 text-slate-500"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <option value={30}>30 Days</option>
                          <option value={60}>60 Days</option>
                          <option value={90}>90 Days</option>
                        </select>
                        <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {notifications.length} New
                        </span>
                      </div>
                    </div>
                    <div className="max-h-80 overflow-y-auto custom-scrollbar">
                      {notifications.map((n) => (
                        <div 
                          key={n.id} 
                          className={cn(
                            "p-4 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-50 last:border-0",
                            n.type === 'license-expired' ? "bg-red-50/30" : 
                            n.type === 'license' && n.days <= 30 ? "bg-amber-50/30" : ""
                          )}
                        >
                          <div className="flex justify-between items-start gap-2">
                            <p className={cn(
                              "text-xs font-bold",
                              n.type === 'license-expired' ? "text-red-600" : 
                              n.type === 'license' && n.days <= 30 ? "text-amber-600" : "text-slate-900"
                            )}>
                              {n.title}
                            </p>
                            <span className={cn(
                              "text-[8px] font-black uppercase px-1.5 py-0.5 rounded-md",
                              n.time === 'Critical' ? "bg-red-100 text-red-700" :
                              n.time === 'Urgent' ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"
                            )}>
                              {n.time}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{n.message}</p>
                        </div>
                      ))}
                    </div>
                    <button className="w-full py-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-emerald-600 hover:bg-slate-50 transition-all border-t border-slate-50">
                      View All Notifications
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <div className="h-8 w-px bg-slate-100 mx-2 hidden sm:block"></div>

          <div className="flex items-center gap-2 md:gap-4">
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 pl-2 pr-4 py-1.5 rounded-2xl hidden md:flex">
              <div className="w-8 h-8 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700 font-black text-sm relative">
                A
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-900 leading-none">Abhilash</p>
              </div>
            </div>

            <button 
              onClick={() => setShowLogoutConfirm(true)}
              className="flex items-center gap-2 px-3 md:px-4 py-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all font-bold text-sm"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>
      
      <div className="flex flex-1">
        {/* Mobile Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] lg:hidden"
            />
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <aside className={cn(
          "fixed inset-y-0 left-0 bg-white border-r border-slate-100 flex flex-col z-[70] transition-all duration-300 lg:translate-x-0 lg:sticky lg:top-20 lg:h-[calc(100vh-80px)]",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full",
          isSidebarCollapsed ? "w-20" : "w-72"
        )}>
          <div className="p-6 lg:hidden flex items-center justify-between border-b border-slate-50 mb-4">
            <span className="font-black text-xl text-slate-900 tracking-tighter">NUTRI</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className={cn(
            "pb-6 pt-4 flex-1 overflow-y-auto custom-scrollbar flex flex-col",
            isSidebarCollapsed ? "px-3" : "px-6"
          )}>
            <div className="relative mb-6">
              {!isSidebarCollapsed ? (
                <>
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search modules..."
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                  />
                </>
              ) : (
                <div className="flex justify-center">
                  <button 
                    onClick={() => setIsSidebarCollapsed(false)}
                    className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-1">
              {!isSidebarCollapsed && (
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 mb-4">Navigation</p>
              )}
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 py-3 rounded-xl transition-all group",
                      isActive 
                        ? "bg-emerald-50 text-emerald-700" 
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900",
                      isSidebarCollapsed ? "justify-center px-0" : "px-3"
                    )}
                    title={isSidebarCollapsed ? item.label : undefined}
                  >
                    <item.icon className={cn(
                      "w-5 h-5 transition-transform group-hover:scale-110 shrink-0",
                      isActive ? "text-emerald-600" : "text-slate-400 group-hover:text-emerald-600"
                    )} />
                    {!isSidebarCollapsed && (
                      <span className="text-xs font-bold tracking-tight truncate">{item.label}</span>
                    )}
                    {isActive && !isSidebarCollapsed && (
                      <motion.div 
                        layoutId="active-pill"
                        className="ml-auto w-1.5 h-1.5 bg-emerald-500 rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            <button 
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className={cn(
                "mt-8 flex items-center gap-3 px-3 py-3 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all group",
                isSidebarCollapsed ? "justify-center" : ""
              )}
            >
              {isSidebarCollapsed ? (
                <ChevronRight className="w-5 h-5" />
              ) : (
                <>
                  <ChevronLeft className="w-5 h-5" />
                  <span className="text-xs font-bold tracking-tight">Collapse Sidebar</span>
                </>
              )}
            </button>
          </div>
        </aside>

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
      <AIChatBot />

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogoutConfirm(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl p-8 text-center"
            >
              <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <LogOut className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Logout Confirmation</h3>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                Are you sure you want to log out of your account? You will need to sign in again to access your kitchens.
              </p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => {
                    // Implement actual logout logic here
                    setShowLogoutConfirm(false);
                  }}
                  className="w-full py-3 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
                >
                  Yes, Log Out
                </button>
                <button 
                  onClick={() => setShowLogoutConfirm(false)}
                  className="w-full py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
