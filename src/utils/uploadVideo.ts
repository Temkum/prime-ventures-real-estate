import { supabase } from '@/integrations/supabase/client';

/**
 * Uploads a single video file to the `property-files` bucket in Supabase Storage.
 * Returns the public URL or throws an error.
 */
export async function uploadVideo(file: File, userId: string): Promise<string> {
  const fileExt = file.name.split('.').pop();
  const filePath = `${userId}/${Date.now()}.${fileExt}`;

  // Upload
  const { error } = await supabase.storage
    .from('property-files')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: true,
      contentType: file.type,
    });

  if (error) {
    throw error;
  }

  // Retrieve public URL
  const {
    data: { publicUrl },
  } = supabase.storage.from('property-files').getPublicUrl(filePath);

  return publicUrl;
}
