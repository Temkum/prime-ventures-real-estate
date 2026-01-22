import { z } from 'zod';

/**
 * Schema matching the `properties` table in Supabase.
 * Includes client-side validation for the add / edit forms.
 */
export const propertySchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
  description: z.string().optional(),
  price: z
    .number({ invalid_type_error: 'Price must be a number' })
    .positive({ message: 'Price must be positive' }),
  currency: z.string().default('XAF'),
  type: z.enum(['sale', 'rent'], {
    required_error: 'Type is required',
  }),
  status: z.enum(['available', 'sold', 'rented']).default('available'),
  bedrooms: z
    .number({ invalid_type_error: 'Bedrooms must be a number' })
    .int()
    .nonnegative()
    .optional(),
  bathrooms: z
    .number({ invalid_type_error: 'Bathrooms must be a number' })
    .int()
    .nonnegative()
    .optional(),
  area_sqm: z
    .number({ invalid_type_error: 'Area must be a number' })
    .positive()
    .optional(),
  address: z.string().optional(),
  city: z.string().min(1, { message: 'City is required' }),
  country: z.string().default('Cameroon'),
  featured_image_file: z
    .instanceof(File, { message: 'Invalid image file' })
    .refine(
      (file) => file.size <= 10 * 1024 * 1024,
      'Image must be less than 10MB',
    )
    .refine(
      (file) =>
        ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(
          file.type,
        ),
      'Image must be JPG, PNG, or WEBP format',
    )
    .optional()
    .nullable(),
  video_file: z
    .instanceof(File, { message: 'Invalid video file' })
    .refine(
      (file) => file.size <= 50 * 1024 * 1024, // 50MB
      'Video must be less than 50MB',
    )
    .refine(
      (file) => ['video/mp4', 'video/webm'].includes(file.type),
      'Video must be MP4 or WEBM format',
    )
    .optional()
    .nullable(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export type PropertyFormValues = z.infer<typeof propertySchema>;
