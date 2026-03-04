import { supabase } from '@/integrations/supabase/client';
import type {
  Tables,
  TablesInsert,
  TablesUpdate,
} from '@/integrations/supabase/types';

export type Property = Tables<'pv_properties'>;
export type NewProperty = TablesInsert<'pv_properties'>;
export type UpdateProperty = TablesUpdate<'pv_properties'>;

export async function getPropertyById(id: string): Promise<Property | null> {
  const { data, error } = await supabase
    .from('pv_properties')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
}

export async function createProperty(payload: NewProperty): Promise<Property> {
  const { data, error } = await supabase
    .from('pv_properties')
    .insert(payload)
    .select('*')
    .single();
  if (error) throw error;
  return data;
}

export async function updateProperty(
  id: string,
  payload: UpdateProperty,
): Promise<Property> {
  const { data, error } = await supabase
    .from('pv_properties')
    .update(payload)
    .eq('id', id)
    .select('*')
    .single();
  if (error) throw error;
  return data;
}

export async function fetchUserProperties(): Promise<Property[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('User not authenticated');
  }

  const { data, error } = await supabase
    .from('pv_properties')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function deleteProperty(id: string): Promise<void> {
  const { error } = await supabase.from('pv_properties').delete().eq('id', id);

  if (error) throw error;
}
