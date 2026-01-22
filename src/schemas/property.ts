import { z } from 'zod';

export const propertySchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),

  description: z.string().optional(),

  price: z
    .number({ invalid_type_error: 'Price must be a number' })
    .positive({ message: 'Price must be positive' }),

  currency: z.string().default('XAF'),

  type: z.enum(['sale', 'rent'], {
    required_error: 'Listing type is required',
  }),

  status: z.enum(['available', 'sold', 'rented']).default('available'),

  bedrooms: z.number().int().nonnegative().optional(),
  bathrooms: z.number().int().nonnegative().optional(),
  area_sqm: z.number().positive().optional(),

  address: z.string().optional(),
  city: z.string().min(1, { message: 'City is required' }),
  country: z.string().default('Cameroon'),

  latitude: z.number().optional(),
  longitude: z.number().optional(),

  // file fields
  featured_image_file: z
    .instanceof(File)
    .refine((file) => file.size <= 5 * 1024 * 1024, 'Image must be ≤ 5MB')
    .refine(
      (file) =>
        ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(
          file.type,
        ),
      'Allowed: JPG, PNG, WEBP',
    )
    .optional()
    .nullable(),

  video_file: z
    .instanceof(File)
    .refine((file) => file.size <= 50 * 1024 * 1024, 'Video must be ≤ 50MB')
    .refine(
      (file) => ['video/mp4', 'video/webm'].includes(file.type),
      'Allowed: MP4, WEBM',
    )
    .optional()
    .nullable(),
});

export type PropertyFormValues = z.infer<typeof propertySchema>;
