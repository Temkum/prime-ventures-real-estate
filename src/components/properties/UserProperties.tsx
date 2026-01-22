import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Plus, Edit, Home, Loader2, Eye, Trash2 } from 'lucide-react';
import { fetchUserProperties, deleteProperty } from '@/api/properties';
import type { Property } from '@/api/properties';
import { useToast } from '@/hooks/use-toast';

interface UserPropertiesProps {
  className?: string;
}

const UserProperties: React.FC<UserPropertiesProps> = ({ className = '' }) => {
  const {
    data: properties = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['user-properties'],
    queryFn: fetchUserProperties,
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">My Properties</h2>
        </div>
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-charcoal-light border border-border rounded-lg p-4 animate-pulse"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-700 rounded-lg"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
        <p className="text-red-400">
          Failed to load properties: {error?.message}
        </p>
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="text-center py-8">
        <Home className="mx-auto text-gray-600 mb-4" size={48} />
        <h3 className="text-lg font-medium mb-2">No Properties Yet</h3>
        <p className="text-gray-400 mb-4">
          Start by adding your first property listing
        </p>
        <Link
          to="/admin/properties/new"
          className="inline-flex items-center gap-2 bg-gold text-charcoal px-4 py-2 rounded-lg font-medium hover:scale-105 transition-transform"
        >
          <Plus size={16} />
          Add Property
        </Link>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">My Properties</h2>
        <Link
          to="/admin/properties/new"
          className="inline-flex items-center gap-2 bg-gold text-charcoal px-3 py-1.5 rounded-lg text-sm font-medium hover:scale-105 transition-transform"
        >
          <Plus size={16} />
          Add New
        </Link>
      </div>

      <div className="space-y-3">
        {properties.map((property) => (
          <PropertyListItem key={property.id} property={property} />
        ))}
      </div>

      <div className="pt-2 border-t border-border">
        <Link
          to="/admin/properties"
          className="text-gold hover:text-gold-light text-sm font-medium flex items-center gap-1"
        >
          View all properties →
        </Link>
      </div>
    </div>
  );
};

interface PropertyListItemProps {
  property: Property;
}

const PropertyListItem: React.FC<PropertyListItemProps> = ({ property }) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteProperty,
    onSuccess: () => {
      toast({
        title: 'Property deleted',
        description: 'Property has been successfully deleted.',
      });
      queryClient.invalidateQueries({ queryKey: ['user-properties'] });
      queryClient.invalidateQueries({ queryKey: ['my-properties'] });
    },
    onError: (error) => {
      toast({
        title: 'Delete failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (window.confirm('Are you sure you want to delete this property?')) {
      deleteMutation.mutate(property.id);
    }
  };
  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(price);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'sold':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="bg-charcoal-light border border-border rounded-lg p-4 hover:border-gold/50 transition-all duration-300">
      <div className="flex items-center gap-4">
        {/* Property Image */}
        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
          <img
            src={property.featured_image_url || '/placeholder-house.jpg'}
            alt={property.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Property Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-medium truncate">{property.title}</h3>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(property.status)}`}
            >
              {property.status}
            </span>
          </div>
          <p className="text-sm text-gray-400 mb-2">
            {property.city}, {property.country}
          </p>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-foreground">
              {formatPrice(property.price, property.currency)}
            </span>
            <div className="flex items-center gap-1">
              <Link
                to={`/admin/properties/${property.id}`}
                className="p-1.5 text-gray-400 hover:text-gold transition-colors"
                title="View property"
              >
                <Eye size={16} />
              </Link>
              <Link
                to={`/admin/properties/${property.id}/edit`}
                className="p-1.5 text-gray-400 hover:text-gold transition-colors"
                title="Edit property"
              >
                <Edit size={16} />
              </Link>
              <button
                onClick={handleDelete}
                className="p-1.5 text-gray-400 hover:text-red-400 transition-colors"
                title="Delete property"
                disabled={deleteMutation.isPending}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProperties;
