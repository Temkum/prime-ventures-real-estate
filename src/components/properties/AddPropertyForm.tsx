import { useState, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { propertySchema, PropertyFormValues } from '@/schemas/property';
import { uploadImage } from '@/utils/uploadImage';
import { uploadVideo } from '@/utils/uploadVideo';
import { createProperty, updateProperty } from '@/api/properties';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

interface AddPropertyFormProps {
  mode: 'create' | 'edit';
  initialValues?: Partial<
    PropertyFormValues & {
      id: string;
      featured_image_url?: string;
      video_url?: string;
    }
  >;
}

export function AddPropertyForm({ mode, initialValues }: AddPropertyFormProps) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(
    initialValues?.featured_image_url ?? null,
  );
  const [videoPreview, setVideoPreview] = useState<string | null>(
    initialValues?.video_url ?? null,
  );
  const [isUploading, setIsUploading] = useState(false);

  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    setValue,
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

  const quillModules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['clean'],
    ],
  };

  const onSubmit = async (values: PropertyFormValues) => {
    console.log('Form submitted with values:', values);
    try {
      // Ensure authenticated user
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();
      if (authError || !user) throw authError ?? new Error('Not authenticated');

      setIsUploading(true);

      // Upload image if file selected
      let imageUrl = initialValues?.featured_image_url ?? null;
      if (values.featured_image_file && values.featured_image_file.size > 0) {
        try {
          imageUrl = await uploadImage(values.featured_image_file, user.id);
        } catch (uploadError) {
          console.error('Image upload failed:', uploadError);
          toast({
            title: 'Image Upload Failed',
            description:
              uploadError instanceof Error
                ? uploadError.message
                : 'Failed to upload image',
            variant: 'destructive',
          });
          setIsUploading(false);
          return; // Stop submission if image upload fails
        }
      }

      // Upload video if file selected
      let videoUrl = initialValues?.video_url ?? null;
      if (values.video_file && values.video_file.size > 0) {
        try {
          videoUrl = await uploadVideo(values.video_file, user.id);
        } catch (uploadError) {
          console.error('Video upload failed:', uploadError);
          toast({
            title: 'Video Upload Failed',
            description:
              uploadError instanceof Error
                ? uploadError.message
                : 'Failed to upload video',
            variant: 'destructive',
          });
          setIsUploading(false);
          return; // Stop submission if video upload fails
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
        video_url: videoUrl,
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
    } finally {
      setIsUploading(false);
    }
  };

  // Preview image when file selected
  const handleImageChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setValue('featured_image_file', file, { shouldValidate: true });
    setImagePreview(URL.createObjectURL(file));
    // Optional: clear native input value so same file can be selected again
    e.target.value = '';
  };

  const handleVideoChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setValue('video_file', file, { shouldValidate: true });
    setVideoPreview(URL.createObjectURL(file));
    e.target.value = '';
  };

  const handleClearImage = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent triggering the parent label's file dialog [cite: 72]
    e.stopPropagation();
    setValue('featured_image_file', null);
    setImagePreview(null);
    if (imageInputRef.current) imageInputRef.current.value = ''; // [cite: 43]
  };

  const handleClearVideo = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent triggering the parent label's file dialog [cite: 91]
    e.stopPropagation();
    setValue('video_file', null);
    setVideoPreview(null);
    if (videoInputRef.current) videoInputRef.current.value = ''; // [cite: 44]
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
              <div className="rounded-lg border border-border bg-charcoal-light overflow-hidden focus-within:ring-2 focus-within:ring-gold transition-all">
                <Controller
                  name="description"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <ReactQuill
                      theme="snow"
                      value={value ?? ''}
                      onChange={(content) => {
                        // Clean empty editor
                        onChange(content === '<p><br></p>' ? '' : content);
                      }}
                      placeholder="Describe the unique features of your property..."
                      className="bg-charcoal-light border border-border rounded-lg 
                   focus-within:ring-2 focus-within:ring-gold focus-within:border-transparent
                   [&_.ql-container]:min-h-[160px] [&_.ql-editor]:text-foreground
                   [&_.ql-toolbar]:bg-charcoal [&_.ql-toolbar]:border-border"
                    />
                  )}
                />
              </div>
              {errors.description && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.description.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <label className="block mb-2 text-sm font-medium">
                Price <span className="danger">*</span>
              </label>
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

          {/* Featured Image */}
          <div className="space-y-2">
            <label className="block text-sm font-medium">
              Featured Image (Optional)
            </label>
            <div className="flex flex-col items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-border border-dashed rounded-lg cursor-pointer bg-charcoal-light hover:bg-opacity-80 transition-all relative">
                <div className="flex flex-col items-center justify-center pt-5 pb-6 w-full h-full">
                  {imagePreview ? (
                    <div className="relative w-full h-full flex items-center justify-center p-4">
                      <img
                        src={imagePreview}
                        alt="preview"
                        className="max-h-48 w-full object-contain rounded"
                      />
                      <button
                        type="button"
                        onClick={handleClearImage}
                        className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white rounded-full p-1.5 shadow-md z-20"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                  ) : (
                    <>
                      <svg
                        className="w-10 h-10 mb-4 text-gold"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                      </svg>
                      <p className="mb-2 text-sm text-foreground">
                        <span className="font-semibold">Click to upload</span>{' '}
                        featured image
                      </p>
                      <p className="text-xs text-gray-400">
                        JPG, PNG, WEBP • max 5MB
                      </p>
                    </>
                  )}
                </div>
                <input
                  ref={imageInputRef}
                  type="file"
                  className="hidden"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={handleImageChange}
                />
              </label>
              {errors.featured_image_file && (
                <p className="text-red-500 text-xs mt-1.5">
                  {errors.featured_image_file.message}
                </p>
              )}
            </div>
          </div>

          {/* Property Video */}
          <div className="space-y-2">
            <label className="block text-sm font-medium">
              Property Video (Optional)
            </label>
            <div className="flex flex-col items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-border border-dashed rounded-lg cursor-pointer bg-charcoal-light hover:bg-opacity-80 transition-all relative">
                <div className="flex flex-col items-center justify-center pt-5 pb-6 w-full h-full">
                  {videoPreview ? (
                    <div className="relative w-full h-full flex items-center justify-center p-4">
                      <video
                        src={videoPreview}
                        controls
                        className="max-h-48 w-full object-contain rounded"
                      />
                      <button
                        type="button"
                        onClick={handleClearVideo}
                        className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white rounded-full p-1.5 shadow-md z-20"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                  ) : (
                    <>
                      <svg
                        className="w-10 h-10 mb-4 text-gold"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                      <p className="mb-2 text-sm text-foreground">
                        <span className="font-semibold">Click to upload</span>{' '}
                        property video
                      </p>
                      <p className="text-xs text-gray-400">
                        MP4, WEBM • max 50MB
                      </p>
                    </>
                  )}
                </div>
                <input
                  ref={videoInputRef}
                  type="file"
                  className="hidden"
                  accept="video/mp4,video/webm"
                  onChange={handleVideoChange}
                />
              </label>
              {errors.video_file && (
                <p className="text-red-500 text-xs mt-1.5">
                  {errors.video_file.message}
                </p>
              )}
            </div>
          </div>
        </section>

        <div className="pt-6 space-y-4">
          <button
            type="submit"
            disabled={isSubmitting || isUploading}
            className="w-full py-4 bg-gold hover:bg-yellow-600 text-charcoal font-bold text-lg rounded-lg shadow-lg hover:shadow-gold/20 transform hover:-translate-y-1 transition-all duration-200 disabled:opacity-50 disabled:translate-y-0"
          >
            {isSubmitting || isUploading
              ? 'Processing...'
              : mode === 'create'
                ? 'Publish Listing'
                : 'Update Property'}
          </button>
        </div>
      </form>
    </div>
  );
}
