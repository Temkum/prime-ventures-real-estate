-- Create storage buckets for property files
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
  ('property-files', 'property-files', true, 52428800, ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'video/mp4', 'video/webm'])
ON CONFLICT (id) DO NOTHING;

-- Create policies for public access to property files
CREATE POLICY "Anyone can view property files" ON storage.objects
  FOR SELECT USING (bucket_id = 'property-files');

CREATE POLICY "Authenticated users can upload property files" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'property-files' AND 
    auth.role() = 'authenticated'
  );

CREATE POLICY "Users can update their own property files" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'property-files' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can delete their own property files" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'property-files' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );
