import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { propertySchema, PropertyFormValues } from '@/schemas/property';
import { uploadImage } from '@/utils/uploadImage';
import { createProperty, updateProperty } from '@/api/properties';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

interface AddPropertyFormProps {
  mode: 'create' | 'edit';
  initialValues?: Partial<
    PropertyFormValues & { id: string; featured_image_url?: string }
  >;
}

export function AddPropertyForm({ mode, initialValues }: AddPropertyFormProps) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [preview, setPreview] = useState<string | null>(
    initialValues?.featured_image_url ?? null,
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm<PropertyFormValues>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      title: initialValues?.title ?? '',
      description: initialValues?.description ?? '',
      price: initialValues?.price ?? 0,
      currency: initialValues?.currency ?? 'XAF',
      type: initialValues?.type ?? 'sale',
      status: initialValues?.status ?? 'available',
      bedrooms: initialValues?.bedrooms ?? undefined,
      bathrooms: initialValues?.bathrooms ?? undefined,
      area_sqm: initialValues?.area_sqm ?? undefined,
      address: initialValues?.address ?? '',
      city: initialValues?.city ?? '',
      country: initialValues?.country ?? 'Cameroon',
      latitude: initialValues?.latitude ?? undefined,
      longitude: initialValues?.longitude ?? undefined,
    },
  });

  const imageFile = watch('featured_image_file');

  const onSubmit = async (values: PropertyFormValues) => {
    console.log('Form submitted with values:', values);
    try {
      // Ensure authenticated user
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();
      if (authError || !user) throw authError ?? new Error('Not authenticated');

      // Upload image if file selected
      let imageUrl = initialValues?.featured_image_url ?? null;
      if (values.featured_image_file && values.featured_image_file.size > 0) {
        try {
          imageUrl = await uploadImage(values.featured_image_file, user.id);
        } catch (uploadError) {
          console.error('Image upload failed:', uploadError);
          // Continue without image if upload fails
          toast({
            title: 'Warning',
            description:
              'Image upload failed, but property was created without image.',
            variant: 'default',
          });
        }
      }

      const payload = {
        title: values.title,
        description: values.description ?? null,
        price: values.price,
        currency: values.currency,
        type: values.type,
        status: values.status,
        bedrooms: values.bedrooms ?? null,
        bathrooms: values.bathrooms ?? null,
        area_sqm: values.area_sqm ?? null,
        address: values.address ?? null,
        city: values.city,
        country: values.country,
        latitude: values.latitude ?? null,
        longitude: values.longitude ?? null,
        featured_image_url: imageUrl,
        user_id: user.id,
      } as const;

      console.log('Sending payload to Supabase:', payload);

      if (mode === 'create') {
        const property = await createProperty(payload);
        toast({
          title: 'Property created',
          description: 'Your property was added successfully.',
        });
        navigate(`/admin/properties/${property.id}`);
      } else if (mode === 'edit' && initialValues?.id) {
        const property = await updateProperty(initialValues.id, payload);
        toast({ title: 'Property updated', description: 'Changes saved.' });
        navigate(`/admin/properties/${property.id}`);
      }
    } catch (err: Error | unknown) {
      console.error('Property submission error:', err);
      const errorMessage =
        err instanceof Error ? err.message : 'Something went wrong';
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    }
  };

  // Preview image when file selected
  const handleImageChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue('featured_image_file', file as File);
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 bg-charcoal border border-border rounded-xl shadow-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground">Property Details</h2>
        <p className="text-sm text-gray-400">
          Fill in the information below to list your property.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Section 1: Basic Information */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold text-gold border-b border-border pb-2">
            Basic Information
          </h3>
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block mb-2 text-sm font-medium">
                Property Title *
              </label>
              <input
                type="text"
                placeholder="e.g. Modern Villa with Pool"
                className="w-full px-4 py-3 bg-charcoal-light border border-border rounded-lg text-foreground focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all placeholder:text-gray-600"
                {...register('title')}
              />
              {errors.title && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">
                Description
              </label>
              <textarea
                className="w-full px-4 py-3 bg-charcoal-light border border-border rounded-lg text-foreground focus:ring-2 focus:ring-gold outline-none transition-all resize-none"
                rows={4}
                placeholder="Describe the unique features of your property..."
                {...register('description')}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <label className="block mb-2 text-sm font-medium">Price *</label>
              <input
                type="number"
                className="w-full px-4 py-3 bg-charcoal-light border border-border rounded-lg text-foreground focus:ring-2 focus:ring-gold outline-none"
                {...register('price', { valueAsNumber: true })}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">Currency</label>
              <select
                className="w-full px-4 py-3 bg-charcoal-light border border-border rounded-lg text-foreground focus:ring-2 focus:ring-gold outline-none appearance-none"
                {...register('currency')}
              >
                <option value="XAF">XAF</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">
                Listing Type *
              </label>
              <select
                className="w-full px-4 py-3 bg-charcoal-light border border-border rounded-lg text-foreground focus:ring-2 focus:ring-gold outline-none"
                {...register('type')}
              >
                <option value="sale">For Sale</option>
                <option value="rent">For Rent</option>
              </select>
            </div>
          </div>
        </section>

        {/* Section 2: Property Specifications */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold text-gold border-b border-border pb-2">
            Specifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block mb-2 text-sm font-medium">Bedrooms</label>
              <input
                type="number"
                className="w-full px-4 py-3 bg-charcoal-light border border-border rounded-lg text-foreground focus:ring-2 focus:ring-gold outline-none"
                {...register('bedrooms', { valueAsNumber: true })}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">
                Bathrooms
              </label>
              <input
                type="number"
                className="w-full px-4 py-3 bg-charcoal-light border border-border rounded-lg text-foreground focus:ring-2 focus:ring-gold outline-none"
                {...register('bathrooms', { valueAsNumber: true })}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">
                Area (sqm)
              </label>
              <input
                type="number"
                className="w-full px-4 py-3 bg-charcoal-light border border-border rounded-lg text-foreground focus:ring-2 focus:ring-gold outline-none"
                {...register('area_sqm', { valueAsNumber: true })}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">Status</label>
              <select
                className="w-full px-4 py-3 bg-charcoal-light border border-border rounded-lg text-foreground focus:ring-2 focus:ring-gold outline-none"
                {...register('status')}
              >
                <option value="available">Available</option>
                <option value="sold">Sold</option>
                <option value="rented">Rented</option>
              </select>
            </div>
          </div>
        </section>

        {/* Section 3: Location */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold text-gold border-b border-border pb-2">
            Location
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block mb-2 text-sm font-medium">
                Full Address
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-charcoal-light border border-border rounded-lg text-foreground focus:ring-2 focus:ring-gold outline-none"
                {...register('address')}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">City *</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-charcoal-light border border-border rounded-lg text-foreground focus:ring-2 focus:ring-gold outline-none"
                {...register('city')}
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">Country</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-charcoal-light border border-border rounded-lg text-foreground focus:ring-2 focus:ring-gold outline-none"
                {...register('country')}
              />
            </div>
          </div>
        </section>

        {/* Section 4: Media */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold text-gold border-b border-border pb-2">
            Media
          </h3>
          <div className="flex flex-col items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-border border-dashed rounded-lg cursor-pointer bg-charcoal-light hover:bg-opacity-80 transition-all">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                {preview ? (
                  <img
                    src={preview}
                    alt="preview"
                    className="h-48 w-full object-contain mb-2 rounded"
                  />
                ) : (
                  <>
                    <svg
                      className="w-8 h-8 mb-4 text-gold"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      ></path>
                    </svg>
                    <p className="mb-2 text-sm text-foreground">
                      <span className="font-semibold">Click to upload</span>{' '}
                      featured image
                    </p>
                    <p className="text-xs text-gray-400">
                      PNG, JPG or WEBP (MAX. 800x400px)
                    </p>
                  </>
                )}
              </div>
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleImageChange}
              />
            </label>
          </div>
        </section>

        {/* Actions */}
        <div className="pt-6 space-y-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-gold hover:bg-yellow-600 text-charcoal font-bold text-lg rounded-lg shadow-lg hover:shadow-gold/20 transform hover:-translate-y-1 transition-all duration-200 disabled:opacity-50 disabled:translate-y-0"
          >
            {isSubmitting
              ? 'Processing...'
              : mode === 'create'
                ? 'Publish Listing'
                : 'Update Property'}
          </button>

          {/* Debug button - remove in production */}
          {process.env.NODE_ENV === 'development' && (
            <button
              type="button"
              onClick={() => {
                console.log('Form errors:', errors);
                console.log('Form values:', watch());
                handleSubmit((data) => console.log('Valid form data:', data))();
              }}
              className="w-full py-2 bg-gray-600 hover:bg-gray-700 text-white text-sm rounded-lg"
            >
              Debug Form
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
