import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Plus, Home, Loader2, Eye } from 'lucide-react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { fetchUserProperties } from '@/api/properties';
import type { Property } from '@/api/properties';

const AdminDashboardPage = () => {
  const { data: properties = [], isLoading } = useQuery({
    queryKey: ['my-properties'],
    queryFn: fetchUserProperties,
  });

  return (
    <DashboardLayout
      title="Dashboard"
      description="Welcome back! Here's an overview of your property portfolio."
    >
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
                value: properties.filter((p) => p.status === 'available').length,
                color: 'text-green-500',
              },
              {
                label: 'Pending/Sold',
                value: properties.filter((p) => p.status !== 'available').length,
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
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Recent Properties</h2>
              <Link
                to="/admin/properties"
                className="text-gold text-sm hover:underline"
              >
                View all
              </Link>
            </div>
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
                <Home className="mx-auto text-gray-600 mb-3" size={40} />
                <h3 className="text-lg font-medium mb-2">No Properties Yet</h3>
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

        {/* Sidebar - Quick Actions */}
        <div className="space-y-6">
          <div className="bg-charcoal-light border border-border rounded-xl p-6">
            <h3 className="font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                to="/admin/properties/new"
                className="flex items-center gap-3 w-full p-3 bg-gold text-charcoal rounded-lg font-medium hover:scale-[1.02] transition-transform"
              >
                <Plus size={20} />
                Add New Property
              </Link>
              <Link
                to="/admin/properties"
                className="flex items-center gap-3 w-full p-3 bg-charcoal border border-border text-gray-300 rounded-lg font-medium hover:border-gold/50 transition-colors"
              >
                <Home size={20} />
                Manage Properties
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

// Property Card Component
const PropertyCard = ({ property }: { property: Property }) => (
  <div className="group bg-charcoal-light border border-border rounded-xl overflow-hidden hover:border-gold/50 transition-all duration-300 shadow-lg">
    <div className="relative h-48 overflow-hidden">
      <img
        src={property.featured_image_url || '/placeholder.svg'}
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
            maximumFractionDigits: 0,
          }).format(property.price)}
        </span>
        <Link
          to={`/admin/properties/${property.id}`}
          className="p-2 bg-charcoal border border-border rounded-lg text-gray-400 hover:text-gold hover:border-gold transition-all"
        >
          <Eye size={18} />
        </Link>
      </div>
    </div>
  </div>
);

export default AdminDashboardPage;
