import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { Licensing } from './pages/Licensing';
import { Kitchens } from './pages/Kitchens';
import { MapView } from './pages/Map';
import { Network } from './pages/Network';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/licensing" element={<Licensing />} />
          <Route path="/kitchens" element={<Kitchens />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/social-network" element={<Network />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

