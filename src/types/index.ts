export interface License {
  id: string;
  name: string;
  status: 'active' | 'pending' | 'expired' | 'required';
  expiryDate?: string;
  description: string;
}

export interface Kitchen {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  status: 'active' | 'pending' | 'paused';
  connectedPlatforms: string[];
  pendingPlatforms: string[];
  ordersToday: number;
  revenueToday: number;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  contact: string;
  rating: number;
}

export interface Query {
  id: string;
  user: string;
  subject: string;
  status: 'open' | 'resolved' | 'in-progress';
  createdAt: string;
}
