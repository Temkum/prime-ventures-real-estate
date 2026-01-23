import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import DOMPurify from 'dompurify';
import {
  ArrowLeft,
  Edit,
  Trash2,
  Loader2,
  MapPin,
  Bed,
  Bath,
  Maximize,
  Calendar,
  Tag,
} from 'lucide-react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { getPropertyById, deleteProperty } from '@/api/properties';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const AdminPropertyDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    data: property,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['property', id],
    queryFn: () => getPropertyById(id!),
    enabled: !!id,
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteProperty(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-properties'] });
      toast({
        title: 'Property deleted',
        description: 'The property has been removed.',
      });
      navigate('/admin/properties');
    },
    onError: (error: Error) => {
      toast({
        title: 'Delete failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleDelete = () => {
    setIsDeleting(true);
    deleteMutation.mutate();
  };

  const formatCurrency = (price: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (isLoading) {
    return (
      <DashboardLayout title="Property Details" description="Loading...">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="animate-spin text-gold" size={48} />
        </div>
      </DashboardLayout>
    );
  }

  if (isError || !property) {
    return (
      <DashboardLayout
        title="Property Details"
        description="Property not found"
      >
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 text-center">
          <p className="text-red-400 mb-4">
            Property not found or you don't have access.
          </p>
          <Link
            to="/admin/properties"
            className="inline-flex items-center gap-2 text-gold hover:underline"
          >
            <ArrowLeft size={16} />
            Back to Properties
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Property Details" description={property.title}>
      {/* Breadcrumb */}
      <nav className="mb-6">
        <Link
          to="/admin/properties"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-gold transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Properties
        </Link>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Featured Image */}
          <div className="relative rounded-xl overflow-hidden bg-charcoal-light border border-border">
            {property.featured_image_url ? (
              <img
                src={property.featured_image_url}
                alt={property.title}
                className="w-full h-80 object-cover"
              />
            ) : (
              <div className="w-full h-80 flex items-center justify-center bg-charcoal-light">
                <p className="text-gray-500">No image available</p>
              </div>
            )}
            <div className="absolute top-4 right-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  property.status === 'available'
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : property.status === 'sold'
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                }`}
              >
                {property.status}
              </span>
            </div>
          </div>

          {/* Property Details */}
          <div className="bg-charcoal-light border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Description</h2>
            <div
              className="text-gray-400 leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(property.description || ''),
              }}
            />
          </div>

          {/* Property Specs */}
          <div className="bg-charcoal-light border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">Property Details</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {property.bedrooms && (
                <div className="flex items-center gap-3 p-4 bg-charcoal rounded-lg">
                  <Bed className="text-gold" size={24} />
                  <div>
                    <p className="text-sm text-gray-500">Bedrooms</p>
                    <p className="font-bold">{property.bedrooms}</p>
                  </div>
                </div>
              )}
              {property.bathrooms && (
                <div className="flex items-center gap-3 p-4 bg-charcoal rounded-lg">
                  <Bath className="text-gold" size={24} />
                  <div>
                    <p className="text-sm text-gray-500">Bathrooms</p>
                    <p className="font-bold">{property.bathrooms}</p>
                  </div>
                </div>
              )}
              {property.area_sqm && (
                <div className="flex items-center gap-3 p-4 bg-charcoal rounded-lg">
                  <Maximize className="text-gold" size={24} />
                  <div>
                    <p className="text-sm text-gray-500">Area</p>
                    <p className="font-bold">{property.area_sqm} m²</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3 p-4 bg-charcoal rounded-lg">
                <Tag className="text-gold" size={24} />
                <div>
                  <p className="text-sm text-gray-500">Type</p>
                  <p className="font-bold capitalize">{property.type}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Price Card */}
          <div className="bg-charcoal-light border border-border rounded-xl p-6">
            <p className="text-sm text-gray-500 mb-1">Price</p>
            <p className="text-3xl font-bold text-gold">
              {formatCurrency(property.price, property.currency)}
            </p>
            {property.type === 'rent' && (
              <p className="text-sm text-gray-400">per month</p>
            )}
          </div>

          {/* Location */}
          <div className="bg-charcoal-light border border-border rounded-xl p-6">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <MapPin className="text-gold" size={18} />
              Location
            </h3>
            <p className="text-gray-400">
              {property.address && (
                <span className="block">{property.address}</span>
              )}
              {property.city}, {property.country}
            </p>
          </div>

          {/* Dates */}
          <div className="bg-charcoal-light border border-border rounded-xl p-6">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Calendar className="text-gold" size={18} />
              Timeline
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Created</span>
                <span>
                  {new Date(property.created_at).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Updated</span>
                <span>
                  {new Date(property.updated_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Link
              to={`/admin/properties/${id}/edit`}
              className="flex items-center justify-center gap-2 w-full bg-gold text-charcoal py-3 rounded-lg font-bold hover:scale-[1.02] transition-transform"
            >
              <Edit size={18} />
              Edit Property
            </Link>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button
                  disabled={isDeleting}
                  className="flex items-center justify-center gap-2 w-full bg-red-500/10 text-red-400 border border-red-500/30 py-3 rounded-lg font-bold hover:bg-red-500/20 transition-colors disabled:opacity-50"
                >
                  {isDeleting ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Trash2 size={18} />
                  )}
                  {isDeleting ? 'Deleting...' : 'Delete Property'}
                </button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-charcoal-light border-border">
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Property?</AlertDialogTitle>
                  <AlertDialogDescription className="text-gray-400">
                    This action cannot be undone. This will permanently delete{' '}
                    <strong className="text-foreground">
                      {property.title}
                    </strong>{' '}
                    from your listings.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="bg-charcoal border-border hover:bg-charcoal-light">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDelete}
                    className="bg-red-500 hover:bg-red-600 text-white"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminPropertyDetailPage;
