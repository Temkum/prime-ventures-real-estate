import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { AddPropertyForm } from '@/components/properties/AddPropertyForm';
import { getPropertyById } from '@/api/properties';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const EditPropertyPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [authUserId, setAuthUserId] = useState<string | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setAuthUserId(user?.id || null);
    };
    getUser();
  }, []);

  const query = useQuery({
    queryKey: ['property', id],
    queryFn: () => getPropertyById(id as string),
    enabled: !!id,
  });

  const property = query.data;

  if (query.isLoading || authUserId === null) {
    return (
      <DashboardLayout title="Edit Property" description="Loading...">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="animate-spin text-gold" size={48} />
        </div>
      </DashboardLayout>
    );
  }

  if (query.isError || !property) {
    toast({
      title: 'Not found',
      description: 'Property not found',
      variant: 'destructive',
    });
    navigate('/admin/properties');
    return null;
  }

  // Verify ownership
  if (property.user_id && property.user_id !== authUserId) {
    toast({
      title: 'Forbidden',
      description: 'You cannot edit this property',
      variant: 'destructive',
    });
    navigate(`/admin/properties/${property.id}`);
    return null;
  }

  return (
    <DashboardLayout title="Edit Property" description={property.title}>
      {/* Breadcrumb */}
      <nav className="mb-6">
        <Link
          to={`/admin/properties/${id}`}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-gold transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Property
        </Link>
      </nav>

      <AddPropertyForm
        mode="edit"
        initialValues={{
          ...property,
          id: property.id,
          featured_image_url: property.featured_image_url ?? undefined,
          type: property.type as 'sale' | 'rent',
          status: property.status as 'available' | 'sold' | 'rented',
        }}
      />
    </DashboardLayout>
  );
};

export default EditPropertyPage;
