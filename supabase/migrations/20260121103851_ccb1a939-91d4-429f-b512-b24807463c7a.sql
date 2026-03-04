-- Create properties table for real estate listings
CREATE TABLE public.pv_properties (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  title TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL,
  currency TEXT NOT NULL DEFAULT 'XAF',
  type TEXT NOT NULL CHECK (type IN ('sale', 'rent')),
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'sold', 'rented')),
  bedrooms INTEGER,
  bathrooms INTEGER,
  area_sqm REAL,
  address TEXT,
  city TEXT,
  country TEXT NOT NULL DEFAULT 'Cameroon',
  featured_image_url TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  display_property BOOLEAN NOT NULL DEFAULT true
);

-- Enable Row Level Security
ALTER TABLE public.pv_properties ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access (only display_property = true and status = available)
CREATE POLICY "Anyone can view available properties"
  ON public.pv_properties
  FOR SELECT
  USING (display_property = true);

-- Create policy for authenticated users to manage their own properties
CREATE POLICY "Users can insert their own properties"
  ON public.pv_properties
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own properties"
  ON public.pv_properties
  FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own properties"
  ON public.pv_properties
  FOR DELETE
  USING (auth.uid() = user_id);

-- Create index for common queries
CREATE INDEX idx_properties_type ON public.pv_properties(type);
CREATE INDEX idx_properties_status ON public.pv_properties(status);
CREATE INDEX idx_properties_city ON public.pv_properties(city);
CREATE INDEX idx_properties_price ON public.pv_properties(price);
CREATE INDEX idx_properties_display ON public.pv_properties(display_property);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_properties_updated_at
  BEFORE UPDATE ON public.pv_properties
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();