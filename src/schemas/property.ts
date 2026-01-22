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
      (file) => file.size <= 5 * 1024 * 1024, // 5MB
      'Image must be less than 5MB',
    )
    .refine((file) => file.type.startsWith('image/'), 'File must be an image')
    .optional()
    .nullable(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export type PropertyFormValues = z.infer<typeof propertySchema>;
