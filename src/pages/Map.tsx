import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search,
  ChefHat,
  AlertCircle,
  Phone,
  Filter,
  ChevronRight,
  ChevronLeft,
  User,
  MapPin,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { MapContainer, TileLayer, Marker, useMap, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix for default marker icons in Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const locations = [
  { 
    id: '1', 
    name: 'Koregaon Park Kitchen', 
    area: 'East Pune', 
    lat: 18.5362, 
    lng: 73.8940, 
    status: 'active', 
    manager: 'Rahul Sharma', 
    phone: '+91 98765 43210',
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
    area: 'West Pune', 
    lat: 18.5590, 
    lng: 73.7797, 
    status: 'active', 
    manager: 'Priya Patel', 
    phone: '+91 98765 43211',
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
    area: 'North-East Pune', 
    lat: 18.5679, 
    lng: 73.9143, 
    status: 'pending', 
    manager: 'Amit Verma', 
    phone: '+91 98765 43212',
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
    area: 'South-West Pune', 
    lat: 18.5074, 
    lng: 73.8077, 
    status: 'paused', 
    manager: 'Sneha Kulkarni', 
    phone: '+91 98765 43213',
    description: 'Centralized hub for traditional Maharashtrian cuisine. Temporarily closed for kitchen renovation and capacity expansion to meet growing demand.',
    images: [
      'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556910110-ad52744d7c1f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?auto=format&fit=crop&q=80&w=800'
    ]
  },
  { 
    id: '5', 
    name: 'Hinjewadi IT Kitchen', 
    area: 'Far West Pune', 
    lat: 18.5913, 
    lng: 73.7389, 
    status: 'active', 
    manager: 'Vikram Singh', 
    phone: '+91 98765 43214',
    description: 'Our largest facility in the Hinjewadi Phase 1 area. Equipped with specialized cold storage and high-capacity ovens for large-scale catering operations.',
    images: [
      'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556910602-3884ee022588?auto=format&fit=crop&q=80&w=800'
    ]
  },
  { 
    id: '6', 
    name: 'Hadapsar Hub', 
    area: 'South-East Pune', 
    lat: 18.5089, 
    lng: 73.9259, 
    status: 'active', 
    manager: 'Anjali Rao', 
    phone: '+91 98765 43215',
    description: 'Serves the Magarpatta and Amanora townships. Known for its efficient delivery network and high customer satisfaction ratings in the South-East region.',
    images: [
      'https://images.unsplash.com/photo-1556910110-ad52744d7c1f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&q=80&w=800'
    ]
  },
];

const containerStyle = {
  width: '100%',
  height: '100%'
};

const center: [number, number] = [19.7507, 75.7139];

function MapController({ center, zoom }: { center: [number, number], zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export function MapView() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'active' | 'pending' | 'paused'>('active');
  const [showDetails, setShowDetails] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mapCenter, setMapCenter] = useState<[number, number]>(center);
  const [mapZoom, setMapZoom] = useState(7);

  const filteredLocations = useMemo(() => 
    locations.filter(loc => loc.status === statusFilter),
    [statusFilter]
  );

  const selectedLocation = useMemo(() => 
    locations.find(loc => loc.id === selectedId),
    [selectedId]
  );

  const stats = useMemo(() => {
    return [
      { label: 'Active', count: locations.filter(l => l.status === 'active').length, color: 'emerald', icon: ChefHat },
      { label: 'Pending', count: locations.filter(l => l.status === 'pending').length, color: 'amber', icon: AlertCircle },
      { label: 'Paused', count: locations.filter(l => l.status === 'paused').length, color: 'slate', icon: X },
    ];
  }, []);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setCurrentImageIndex(0);
    const loc = locations.find(l => l.id === id);
    if (loc) {
      setMapCenter([loc.lat, loc.lng]);
      setMapZoom(14);
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedLocation) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedLocation.images.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedLocation) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedLocation.images.length) % selectedLocation.images.length);
    }
  };

  return (
    <div className="h-[calc(100vh-128px)] flex flex-col -m-8">
      <div className="flex-1 relative min-h-0 bg-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <MapContainer 
            center={center} 
            zoom={7} 
            style={{ height: '100%', width: '100%' }}
            zoomControl={false}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapController center={mapCenter} zoom={mapZoom} />
            
            {filteredLocations.map((loc) => (
              <Marker 
                key={loc.id} 
                position={[loc.lat, loc.lng]}
                eventHandlers={{
                  click: () => handleSelect(loc.id),
                }}
                icon={L.divIcon({
                  className: 'custom-div-icon',
                  html: `<div style="background-color: ${loc.status === 'active' ? '#10b981' : loc.status === 'pending' ? '#f59e0b' : '#94a3b8'}; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.2);"></div>`,
                  iconSize: [20, 20],
                  iconAnchor: [10, 10],
                })}
              >
                <Popup>
                  <div className="p-1 min-w-[200px]">
                    <div className="h-24 w-full rounded-lg overflow-hidden mb-2">
                      <img 
                        src={loc.images[0]} 
                        alt={loc.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm leading-tight">{loc.name}</h4>
                    <p className="text-[10px] text-slate-500 mb-2">{loc.area}</p>
                    <button 
                      onClick={() => {
                        setSelectedId(loc.id);
                        setShowDetails(true);
                      }}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 text-[10px] font-bold"
                    >
                      View Details
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Floating Top Header Overlay */}
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between pointer-events-none z-10">
          <div className="bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl border border-slate-200 shadow-xl pointer-events-auto flex items-center gap-6">
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">Maharashtra Kitchen Network</h1>
              <p className="text-[10px] text-slate-500">Monitoring cloud kitchen operations</p>
            </div>

            <div className="h-8 w-px bg-slate-200" />

            <div className="flex items-center gap-2 bg-slate-100/50 p-1 rounded-xl border border-slate-200/50">
              <div className="px-2 py-1">
                <Filter className="w-3 h-3 text-slate-400" />
              </div>
              {(['active', 'pending', 'paused'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={cn(
                    "p-1.5 rounded-lg transition-all flex items-center justify-center",
                    statusFilter === status 
                      ? "bg-white shadow-sm ring-1 ring-slate-200" 
                      : "hover:bg-white/50"
                  )}
                  title={status.charAt(0).toUpperCase() + status.slice(1)}
                >
                  <div className={cn(
                    "w-2.5 h-2.5 rounded-full",
                    status === 'active' ? "bg-emerald-500" :
                    status === 'pending' ? "bg-amber-500" : "bg-slate-400"
                  )} />
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 pointer-events-auto">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search..."
                className="w-48 pl-9 pr-4 py-2 bg-white/90 backdrop-blur-md border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-lg transition-all focus:w-64"
              />
            </div>
          </div>
        </div>

        {/* Detailed Kitchen Info Panel */}
        {selectedLocation && showDetails && (
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="absolute top-32 left-6 w-80 bg-white/95 backdrop-blur-md rounded-3xl border border-slate-200 shadow-2xl z-20 overflow-hidden"
          >
            <div className="relative h-48 w-full overflow-hidden group/slider">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentImageIndex}
                  src={selectedLocation.images[currentImageIndex]} 
                  alt={selectedLocation.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Slider Controls */}
              {selectedLocation.images.length > 1 && (
                <>
                  <button 
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-white/20 backdrop-blur-md hover:bg-white/40 rounded-full transition-all opacity-0 group-hover/slider:opacity-100 text-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-white/20 backdrop-blur-md hover:bg-white/40 rounded-full transition-all opacity-0 group-hover/slider:opacity-100 text-white"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  
                  {/* Dots */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {selectedLocation.images.map((_, idx) => (
                      <div 
                        key={idx}
                        className={cn(
                          "w-1.5 h-1.5 rounded-full transition-all",
                          idx === currentImageIndex ? "bg-white w-3" : "bg-white/40"
                        )}
                      />
                    ))}
                  </div>
                </>
              )}

              <button 
                onClick={() => setShowDetails(false)}
                className="absolute top-3 right-3 p-2 bg-black/20 backdrop-blur-md hover:bg-black/40 rounded-full transition-colors text-white"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6">
                <span className={cn(
                  "text-[10px] uppercase tracking-widest font-black px-2 py-0.5 rounded-md",
                  selectedLocation.status === 'active' ? "bg-emerald-500 text-white" :
                  selectedLocation.status === 'pending' ? "bg-amber-500 text-white" : "bg-slate-500 text-white"
                )}>
                  {selectedLocation.status}
                </span>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-slate-900 leading-tight">{selectedLocation.name}</h2>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                  <MapPin className="w-3 h-3" />
                  {selectedLocation.area}
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    "{selectedLocation.description}"
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
                    <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Run By</p>
                      <p className="text-sm font-bold text-slate-700">{selectedLocation.manager}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Contact</p>
                      <p className="text-sm font-bold text-slate-700">{selectedLocation.phone}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Floating Legend Overlay */}
        <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-xl max-w-xs z-10">
          <h4 className="text-sm font-bold text-slate-900 mb-2">Map Legend</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              Active Kitchen
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              Pending Setup
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <div className="w-3 h-3 rounded-full bg-slate-400"></div>
              Paused/Maintenance
            </div>
          </div>
        </div>
      </div>

      {/* Status Summary Tiles */}
      <div className="p-6 bg-white border-t border-slate-100 grid grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setStatusFilter(stat.label.toLowerCase() as any)}
            className={cn(
              "p-4 rounded-2xl border transition-all cursor-pointer group flex items-center gap-4",
              statusFilter === stat.label.toLowerCase() 
                ? "bg-slate-50 border-slate-300 shadow-sm" 
                : "bg-white border-slate-100 hover:border-slate-200 hover:shadow-md"
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
              stat.color === 'emerald' ? "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white" :
              stat.color === 'amber' ? "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white" :
              "bg-slate-100 text-slate-500 group-hover:bg-slate-600 group-hover:text-white"
            )}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-xl font-black text-slate-900">{stat.count}</p>
            </div>
            {statusFilter === stat.label.toLowerCase() && (
              <div className="ml-auto w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
