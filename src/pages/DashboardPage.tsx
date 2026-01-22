import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useLocation } from 'react-router-dom';
import {
  Plus,
  Edit,
  Home,
  Loader2,
  Users,
  LayoutDashboard,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
} from 'lucide-react';
import { RequireAuth } from '@/components/RequireAuth';
import { supabase } from '@/integrations/supabase/client';
import type { Property } from '@/api/properties';
import { fetchUserProperties } from '@/api/properties';
import UserProperties from '@/components/properties/UserProperties';

const DashboardPage = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const {
    data: properties = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['my-properties'],
    queryFn: fetchUserProperties,
  });

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
    { label: 'My Properties', icon: Home, path: '/admin/properties' },
    { label: 'Users', icon: Users, path: '/admin/users' },
    { label: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  return (
    <RequireAuth>
      <div className="min-h-screen bg-charcoal flex overflow-hidden text-foreground">
        {/* --- MOBILE SIDEBAR OVERLAY --- */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* --- SIDEBAR --- */}
        <aside
          className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-charcoal-light border-r border-border transition-transform duration-300 lg:static lg:translate-x-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        >
          <div className="flex flex-col h-full">
            <div className="p-6 flex items-center gap-3">
              <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center">
                <Home className="text-charcoal" size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight">
                REALTY<span className="text-gold">OS</span>
              </span>
            </div>

            <nav className="flex-1 px-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    location.pathname === item.path
                      ? 'bg-gold text-charcoal'
                      : 'hover:bg-white/5 text-gray-400'
                  }`}
                >
                  <item.icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-border">
              <button className="flex items-center gap-3 w-full px-4 py-3 text-gray-400 hover:text-red-400 transition-colors">
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </aside>

        {/* --- MAIN CONTENT AREA --- */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Top Header */}
          <header className="h-16 flex items-center justify-between px-6 bg-charcoal-light border-b border-border">
            <button
              className="lg:hidden text-gray-400"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>

            <div className="relative max-w-md w-full hidden md:block">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                size={18}
              />
              <input
                type="text"
                placeholder="Search properties..."
                className="w-full bg-charcoal border border-border rounded-full py-2 pl-10 pr-4 focus:ring-1 focus:ring-gold outline-none"
              />
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium leading-none">John Doe</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-border border border-gold/50 flex items-center justify-center overflow-hidden">
                <img
                  src="https://ui-avatars.com/api/?name=John+Doe&background=D4AF37&color=fff"
                  alt="avatar"
                />
              </div>
            </div>
          </header>

          {/* Scrollable Viewport */}
          <main className="flex-1 overflow-y-auto p-6 bg-charcoal">
            <div className="max-w-7xl mx-auto">
              {/* Page Title */}
              <div className="mb-8">
                <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
                <p className="text-gray-400">
                  Welcome back! Here's an overview of your property portfolio.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Status Stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                      {
                        label: 'Total Properties',
                        value: properties.length,
                        color: 'text-gold',
                      },
                      {
                        label: 'Active Listings',
                        value: properties.filter(
                          (p) => p.status === 'available',
                        ).length,
                        color: 'text-green-500',
                      },
                      {
                        label: 'Pending/Sold',
                        value: properties.filter(
                          (p) => p.status !== 'available',
                        ).length,
                        color: 'text-blue-500',
                      },
                    ].map((stat, i) => (
                      <div
                        key={i}
                        className="bg-charcoal-light p-6 rounded-xl border border-border"
                      >
                        <p className="text-sm text-gray-400">{stat.label}</p>
                        <p className={`text-3xl font-bold mt-1 ${stat.color}`}>
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Recent Properties Preview */}
                  <div>
                    <h2 className="text-xl font-semibold mb-4">
                      Recent Properties
                    </h2>
                    {isLoading ? (
                      <div className="h-32 flex items-center justify-center">
                        <Loader2 className="animate-spin text-gold" size={32} />
                      </div>
                    ) : properties.length > 0 ? (
                      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                        {properties.slice(0, 4).map((property) => (
                          <PropertyCard key={property.id} property={property} />
                        ))}
                      </div>
                    ) : (
                      <div className="bg-charcoal-light border-2 border-dashed border-border rounded-xl p-8 text-center">
                        <Home
                          className="mx-auto text-gray-600 mb-3"
                          size={40}
                        />
                        <h3 className="text-lg font-medium mb-2">
                          No Properties Yet
                        </h3>
                        <p className="text-gray-400 text-sm mb-4">
                          Add your first property to get started
                        </p>
                        <Link
                          to="/admin/properties/new"
                          className="inline-flex items-center gap-2 bg-gold text-charcoal px-4 py-2 rounded-lg text-sm font-bold hover:scale-105 transition-transform"
                        >
                          <Plus size={16} />
                          Add Property
                        </Link>
                      </div>
                    )}
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  <UserProperties />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </RequireAuth>
  );
};

const PropertyCard = ({ property }) => (
  <div className="group bg-charcoal-light border border-border rounded-xl overflow-hidden hover:border-gold/50 transition-all duration-300 shadow-lg">
    <div className="relative h-48 overflow-hidden">
      <img
        src={property.featured_image_url || '/placeholder-house.jpg'}
        alt={property.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute top-3 right-3 bg-charcoal/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gold border border-gold/20 uppercase">
        {property.status}
      </div>
    </div>
    <div className="p-5">
      <h3 className="font-bold text-lg truncate mb-1 group-hover:text-gold transition-colors">
        {property.title}
      </h3>
      <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
        <Home size={14} /> {property.city}, {property.country}
      </p>
      <div className="flex items-center justify-between border-t border-border pt-4">
        <span className="text-lg font-bold text-foreground">
          {new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: property.currency,
          }).format(property.price)}
        </span>
        <div className="flex gap-3">
          <Link
            to={`/properties/${property.id}/edit`}
            className="p-2 bg-charcoal border border-border rounded-lg text-gray-400 hover:text-gold hover:border-gold transition-all"
          >
            <Edit size={18} />
          </Link>
        </div>
      </div>
    </div>
  </div>
);

export default DashboardPage;
