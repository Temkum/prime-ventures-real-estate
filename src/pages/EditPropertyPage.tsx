import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { RequireAuth } from '@/components/RequireAuth';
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

  // handle loading / error
  if (query.isLoading || authUserId === null) return null;
  if (query.isError || !property) {
    toast({
      title: 'Not found',
      description: 'Property not found',
      variant: 'destructive',
    });
    navigate('/properties');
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
    <RequireAuth>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-24 pb-16 container mx-auto px-6">
          <h1 className="font-display text-3xl mb-8">Edit Property</h1>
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
        </main>
        <Footer />
        <BackToTop />
      </div>
    </RequireAuth>
  );
};

export default EditPropertyPage;
