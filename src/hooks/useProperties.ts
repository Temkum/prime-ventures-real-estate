import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export type PropertyType = 'sale' | 'rent';
export type PropertyStatus = 'available' | 'sold' | 'rented';
export type SortOption = 'newest' | 'price_asc' | 'price_desc';

export interface Property {
  id: string;
  created_at: string;
  updated_at: string;
  title: string;
  description: string | null;
  price: number;
  currency: string;
  type: PropertyType;
  status: PropertyStatus;
  bedrooms: number | null;
  bathrooms: number | null;
  area_sqm: number | null;
  address: string | null;
  city: string | null;
  country: string;
  featured_image_url: string | null;
  video_url: string | null;
  latitude: number | null;
  longitude: number | null;
  user_id: string | null;
  display_property: boolean;
}

export interface PropertyFilters {
  type?: PropertyType | 'all';
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number | 'any';
  search?: string;
  sort?: SortOption;
}

async function fetchProperties(filters: PropertyFilters): Promise<Property[]> {
  let query = supabase
    .from('pv_properties')
    .select('*')
    .eq('display_property', true)
    .eq('status', 'available');

  // Apply type filter
  if (filters.type && filters.type !== 'all') {
    query = query.eq('type', filters.type);
  }

  // Apply price filters
  if (filters.minPrice && filters.minPrice > 0) {
    query = query.gte('price', filters.minPrice);
  }
  if (filters.maxPrice && filters.maxPrice > 0) {
    query = query.lte('price', filters.maxPrice);
  }

  // Apply bedrooms filter
  if (filters.bedrooms && filters.bedrooms !== 'any') {
    query = query.eq('bedrooms', filters.bedrooms);
  }

  // Apply search filter
  if (filters.search && filters.search.trim()) {
    const searchTerm = `%${filters.search.trim()}%`;
    query = query.or(
      `title.ilike.${searchTerm},city.ilike.${searchTerm},address.ilike.${searchTerm}`,
    );
  }

  // Apply sorting
  switch (filters.sort) {
    case 'price_asc':
      query = query.order('price', { ascending: true });
      break;
    case 'price_desc':
      query = query.order('price', { ascending: false });
      break;
    case 'newest':
    default:
      query = query.order('created_at', { ascending: false });
      break;
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return (data as Property[]) || [];
}

async function fetchPropertyById(id: string): Promise<Property | null> {
  const { data, error } = await supabase
    .from('pv_properties')
    .select('*')
    .eq('id', id)
    .eq('display_property', true)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data as Property | null;
}

export function useProperties(filters: PropertyFilters = {}) {
  return useQuery({
    queryKey: ['properties', filters],
    queryFn: () => fetchProperties(filters),
  });
}

export function useProperty(id: string) {
  return useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchPropertyById(id),
    enabled: !!id,
  });
}
