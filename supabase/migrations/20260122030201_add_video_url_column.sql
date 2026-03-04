-- Add video_url column to properties table
ALTER TABLE public.pv_properties ADD COLUMN video_url TEXT;

-- Add comment to describe the column
COMMENT ON COLUMN public.pv_properties.video_url IS 'URL to the property video file stored in Supabase Storage';
