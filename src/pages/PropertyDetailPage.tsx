import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import DOMPurify from 'dompurify';
import { motion, AnimatePresence } from 'framer-motion';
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
  Play,
  Image as ImageIcon,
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAFAFA]">
        <Header />
        <main className="pt-32 pb-16 container mx-auto px-6">
          <Skeleton className="h-4 w-32 mb-8 bg-[#1A1A1A]/5" />
          <Skeleton className="aspect-[21/9] w-full mb-12 bg-[#1A1A1A]/5" />
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-6">
              <Skeleton className="h-12 w-3/4 bg-[#1A1A1A]/5" />
              <Skeleton className="h-64 w-full bg-[#1A1A1A]/5" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (isError || !property) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex flex-col text-[#1A1A1A]">
        <Header />
        <main className="flex-1 pt-32 flex items-center justify-center">
          <div className="text-center">
            <AlertCircle
              size={48}
              className="mx-auto text-[#B8860B] mb-6"
              strokeWidth={1}
            />
            <h1 className="font-serif text-4xl mb-4">Estate Not Found</h1>
            <Button
              asChild
              variant="link"
              className="text-[#B8860B] uppercase tracking-widest text-xs"
            >
              <Link to="/properties">Return to Portfolio</Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#1A1A1A]">
      <Header />

      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-6">
          {/* Breadcrumb */}
          <div className="mb-10">
            <Link
              to="/properties"
              className="group inline-flex items-center gap-3 text-[#1A1A1A]/40 hover:text-[#B8860B] transition-all text-[10px] uppercase tracking-[0.2em] font-bold"
            >
              <ArrowLeft
                size={14}
                className="group-hover:-translate-x-2 transition-transform"
              />
              Back to Portfolio
            </Link>
          </div>

          {/* Luxury Gallery Frame */}
          <div className="relative aspect-[21/9] w-full mb-16 overflow-hidden bg-[#F5F5F5] shadow-[0_30px_100px_rgba(0,0,0,0.05)]">
            <AnimatePresence mode="wait">
              {activeMedia === 'image' ? (
                <motion.img
                  key="img"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  src={property.featured_image_url}
                  className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-1000"
                />
              ) : (
                <motion.div
                  key="vid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full"
                >
                  <video
                    src={property.video_url}
                    controls
                    className="w-full h-full object-cover"
                    autoPlay
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Float Controls */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full border border-white shadow-xl">
              <button
                onClick={() => setActiveMedia('image')}
                className={`flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold transition-colors ${activeMedia === 'image' ? 'text-[#B8860B]' : 'text-[#1A1A1A]/40'}`}
              >
                <ImageIcon size={14} /> Photography
              </button>
              <div className="w-[1px] h-4 bg-[#1A1A1A]/10" />
              <button
                onClick={() => setActiveMedia('video')}
                className={`flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold transition-colors ${activeMedia === 'video' ? 'text-[#B8860B]' : 'text-[#1A1A1A]/40'}`}
              >
                <Play size={14} /> Cinema
              </button>
            </div>

            <div className="absolute top-8 left-8 flex gap-3">
              <Badge className="bg-[#B8860B] text-white rounded-none px-4 py-2 text-[10px] uppercase tracking-widest border-none">
                For {property.type}
              </Badge>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-16">
            {/* Primary Details */}
            <div className="lg:col-span-8 space-y-16">
              <section>
                <div className="flex justify-between items-start mb-8">
                  <h1 className="font-serif text-4xl md:text-6xl leading-tight max-w-2xl">
                    {property.title}
                  </h1>
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleShare}
                      className="rounded-full border-[#1A1A1A]/50 hover:border-[#B8860B] transition-colors group"
                      title="Share this property"
                    >
                      <Share2
                        size={18}
                        className="text-white group-hover:text-[#B8860B]"
                      />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full border-[#1A1A1A]/10 hover:border-[#B8860B] transition-colors group"
                      title="Add to favorites"
                    >
                      <Heart
                        size={18}
                        className="text-white group-hover:text-[#B8860B]"
                      />
                    </Button>
                  </div>
                </div>

                <p className="flex items-center gap-3 text-[#1A1A1A]/40 text-sm tracking-widest uppercase mb-12">
                  <MapPin
                    size={16}
                    className="text-[#B8860B]"
                    strokeWidth={1.5}
                  />
                  {property.address && `${property.address}, `} {property.city},{' '}
                  {property.country}
                </p>

                {/* Architectural Stats Grid */}
                <div className="grid grid-cols-3 border-y border-[#1A1A1A]/5 py-12">
                  <div className="text-center border-r border-[#1A1A1A]/5">
                    <Bed size={24} className="mx-auto text-[#B8860B] mb-3" />
                    <p className="font-serif text-3xl mb-2">
                      {property.bedrooms}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/40">
                      Bedrooms
                    </p>
                  </div>
                  <div className="text-center border-r border-[#1A1A1A]/5">
                    <Bath size={24} className="mx-auto text-[#B8860B] mb-3" />
                    <p className="font-serif text-3xl mb-2">
                      {property.bathrooms}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/40">
                      Bathrooms
                    </p>
                  </div>
                  <div className="text-center">
                    <Maximize2
                      size={24}
                      className="mx-auto text-[#B8860B] mb-3"
                    />
                    <p className="font-serif text-3xl mb-2">
                      {property.area_sqm}m²
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/40">
                      Living Space
                    </p>
                  </div>
                </div>
              </section>

              <section className="prose prose-slate max-w-none">
                <h2 className="font-serif text-2xl mb-8">The Narrative</h2>
                <div
                  className="font-sans text-[#1A1A1A]/60 leading-[1.8] text-lg"
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(property.description || ''),
                  }}
                />
              </section>

              <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-[#1A1A1A]/30 pt-8">
                <Calendar size={14} /> Curator Note: Listed{' '}
                {formatDate(property.created_at)}
              </div>
            </div>

            {/* Transaction Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-32 bg-white border border-[#1A1A1A]/5 p-10 shadow-[0_40px_80px_rgba(0,0,0,0.03)]">
                <div className="mb-10">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#1A1A1A]/40 mb-4 font-bold">
                    Inquiry Value
                  </p>
                  <p className="font-serif text-4xl text-[#1A1A1A]">
                    {formatPrice(property.price, property.currency)}
                  </p>
                  {property.type === 'rent' && (
                    <span className="text-xs text-[#1A1A1A]/40 tracking-widest uppercase">
                      / Month
                    </span>
                  )}
                </div>

                <div className="space-y-4">
                  <Button
                    onClick={() => navigate('/#contact')}
                    className="w-full py-7 bg-[#1A1A1A] text-white hover:bg-[#B8860B] transition-all rounded-none text-sm uppercase tracking-[0.2em] font-bold"
                  >
                    <Phone size={14} className="mr-3" /> Secure Consultation
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full py-7 border-[#1A1A1A]/10 text-white hover:bg-[#1A1A1A] hover:text-white transition-all rounded-none text-sm uppercase tracking-[0.2em] font-bold"
                    asChild
                  >
                    <a href="mailto:info@primeventuresholdingsltd.com">
                      <Mail size={14} className="mr-3" /> Private Inquiry
                    </a>
                  </Button>
                </div>

                <p className="mt-8 pt-8 border-t border-[#1A1A1A]/5 text-[#1A1A1A]/30 text-[9px] text-center uppercase tracking-widest">
                  Ref: {property.id.slice(0, 8).toUpperCase()}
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
