import { useState } from 'react'; // Added useState for media toggling
import { Link, useParams, useNavigate } from 'react-router-dom';
import DOMPurify from 'dompurify';
import {
  ArrowLeft,
  Bed,
  Bath,
  Maximize2,
  MapPin,
  Calendar,
  Phone,
  Mail,
  Share2,
  Heart,
  AlertCircle,
  Play, // Added for video icon
  Image as ImageIcon, // Renamed to avoid conflict
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useProperty } from '@/hooks/useProperties';
import { useToast } from '@/hooks/use-toast';

const PropertyDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { data: property, isLoading, isError, error } = useProperty(id || '');

  // State to track which media is being viewed
  const [activeMedia, setActiveMedia] = useState<'image' | 'video'>('image');

  const formatPrice = (price: number, currency: string) => {
    return (
      new Intl.NumberFormat('fr-CM', {
        style: 'decimal',
        maximumFractionDigits: 0,
      }).format(price) + ` ${currency}`
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: property?.title,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast({
        title: 'Link copied',
        description: 'Property link has been copied to clipboard.',
      });
    }
  };

  const handleContact = () => {
    navigate('/#contact');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-24 pb-16">
          <div className="container mx-auto px-6">
            <Skeleton className="h-6 w-32 mb-6" />
            <Skeleton className="aspect-[16/9] w-full max-w-4xl mb-8 rounded-lg" />
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-32 w-full" />
              </div>
              <div>
                <Skeleton className="h-64 w-full rounded-lg" />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (isError || !property) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-24 pb-16">
          <div className="container mx-auto px-6">
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 text-cream-muted hover:text-gold transition-colors text-sm mb-8"
            >
              <ArrowLeft size={16} />
              Back to Properties
            </Link>

            <div className="flex flex-col items-center justify-center py-16 text-center">
              <AlertCircle size={64} className="text-destructive mb-6" />
              <h1 className="font-display text-3xl font-medium mb-4">
                Property Not Found
              </h1>
              <p className="text-cream-muted max-w-md mb-8">
                {error?.message ||
                  "The property you're looking for doesn't exist or has been removed."}
              </p>
              <Button
                asChild
                className="bg-gold text-primary-foreground hover:bg-gold/90"
              >
                <Link to="/properties">Browse All Properties</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="mb-6">
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 text-cream-muted hover:text-gold transition-colors text-sm"
            >
              <ArrowLeft size={16} />
              Back to Properties
            </Link>
          </div>

          {/* --- UPDATED MEDIA GALLERY --- */}
          <div className="relative aspect-[16/9] max-w-5xl mb-8 rounded-lg overflow-hidden bg-black shadow-2xl">
            {activeMedia === 'image' ? (
              property.featured_image_url ? (
                <img
                  src={property.featured_image_url}
                  alt={property.title}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <span className="text-muted-foreground text-lg">
                    No Image Available
                  </span>
                </div>
              )
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <video
                  src={property.video_url}
                  controls
                  className="w-full h-full object-contain"
                  autoPlay
                />
              </div>
            )}

            {/* Media Toggles (Only show if both exist) */}
            {property.featured_image_url && property.video_url && (
              <div className="absolute bottom-4 right-4 flex gap-2 bg-black/40 backdrop-blur-md p-1.5 rounded-full border border-white/10">
                <Button
                  size="sm"
                  variant={activeMedia === 'image' ? 'default' : 'ghost'}
                  className={`rounded-full gap-2 transition-all ${activeMedia === 'image' ? 'bg-gold text-primary-foreground' : 'text-white hover:bg-white/10'}`}
                  onClick={() => setActiveMedia('image')}
                >
                  <ImageIcon size={16} />
                  Photos
                </Button>
                <Button
                  size="sm"
                  variant={activeMedia === 'video' ? 'default' : 'ghost'}
                  className={`rounded-full gap-2 transition-all ${activeMedia === 'video' ? 'bg-gold text-primary-foreground' : 'text-white hover:bg-white/10'}`}
                  onClick={() => setActiveMedia('video')}
                >
                  <Play size={16} fill="currentColor" />
                  Video
                </Button>
              </div>
            )}

            {/* Badges */}
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge className="bg-gold text-primary-foreground uppercase text-sm tracking-wider px-3 py-1">
                For {property.type}
              </Badge>
              <Badge
                variant="secondary"
                className="bg-secondary text-secondary-foreground uppercase text-sm tracking-wider px-3 py-1"
              >
                {property.status}
              </Badge>
            </div>

            {/* Action Buttons */}
            <div className="absolute top-4 right-4 flex gap-2">
              <Button
                variant="secondary"
                size="icon"
                onClick={handleShare}
                className="bg-background/80 backdrop-blur-sm hover:bg-background"
              >
                <Share2 size={18} />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="bg-background/80 backdrop-blur-sm hover:bg-background"
              >
                <Heart size={18} />
              </Button>
            </div>
          </div>
          {/* --- END MEDIA GALLERY --- */}

          {/* Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h1 className="font-display text-3xl md:text-4xl font-medium mb-3">
                  {property.title}
                </h1>
                {(property.city || property.address) && (
                  <p className="text-cream-muted text-lg flex items-center gap-2">
                    <MapPin size={20} className="text-gold" />
                    {property.address && `${property.address}, `}
                    {property.city && `${property.city}, `}
                    {property.country}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-6 py-6 border-y border-border">
                {property.bedrooms !== null && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                      <Bed size={24} className="text-gold" />
                    </div>
                    <div>
                      <p className="font-display text-xl font-medium">
                        {property.bedrooms}
                      </p>
                      <p className="text-cream-muted text-sm">Bedrooms</p>
                    </div>
                  </div>
                )}
                {property.bathrooms !== null && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                      <Bath size={24} className="text-gold" />
                    </div>
                    <div>
                      <p className="font-display text-xl font-medium">
                        {property.bathrooms}
                      </p>
                      <p className="text-cream-muted text-sm">Bathrooms</p>
                    </div>
                  </div>
                )}
                {property.area_sqm !== null && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                      <Maximize2 size={24} className="text-gold" />
                    </div>
                    <div>
                      <p className="font-display text-xl font-medium">
                        {property.area_sqm}
                      </p>
                      <p className="text-cream-muted text-sm">Square Meters</p>
                    </div>
                  </div>
                )}
              </div>

              {property.description && (
                <div>
                  <h2 className="font-display text-2xl font-medium mb-4">
                    Description
                  </h2>
                  <div
                    className="text-cream-muted leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(property.description || ''),
                    }}
                  />
                </div>
              )}

              <div className="flex items-center gap-2 text-cream-muted text-sm">
                <Calendar size={16} />
                Listed on {formatDate(property.created_at)}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 bg-card border border-border rounded-lg p-6 space-y-6">
                <div>
                  <p className="text-cream-muted text-sm mb-1">
                    {property.type === 'sale'
                      ? 'Selling Price'
                      : 'Monthly Rent'}
                  </p>
                  <p className="font-display text-3xl text-gold font-medium">
                    {formatPrice(property.price, property.currency)}
                  </p>
                  {property.type === 'rent' && (
                    <p className="text-cream-muted text-sm">per month</p>
                  )}
                </div>

                <div className="space-y-3">
                  <Button
                    onClick={handleContact}
                    className="w-full bg-gold text-primary-foreground hover:bg-gold/90"
                  >
                    <Phone size={18} className="mr-2" />
                    Contact Agent
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-gold text-gold hover:bg-gold hover:text-primary-foreground"
                    asChild
                  >
                    <a href="mailto:info@primeventuresholdingsltd.com">
                      <Mail size={18} className="mr-2" />
                      Send Email
                    </a>
                  </Button>
                </div>

                <p className="text-cream-muted text-xs text-center">
                  Property ID: {property.id.slice(0, 8).toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default PropertyDetailPage;
