import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error(
      '404 Error: User attempted to access non-existent route:',
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-charcoal overflow-hidden text-white">
      {/* Subtle Background Element */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-gold uppercase tracking-[0.5em] text-xs mb-4 block">
            Error Code 404
          </span>

          <h1 className="font-display text-7xl md:text-5xl font-light mb-6">
            Oops You Lost<span className="italic">?</span>
          </h1>

          <p className="font-body text-cream-muted max-w-md mx-auto mb-12 leading-relaxed">
            The property or page you are looking for doesn't exist in our
            current portfolio.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {/* Go Back Button */}
            <button
              onClick={() => navigate(-1)}
              className="group flex items-center gap-2 font-body text-sm uppercase tracking-widest text-white/70 hover:text-gold transition-colors"
            >
              <ArrowLeft
                size={18}
                className="transition-transform group-hover:-translate-x-2"
              />
              Go Back
            </button>

            <div className="hidden sm:block w-[1px] h-8 bg-white/10" />

            {/* Return Home Button */}
            <Link
              to="/"
              className="flex items-center gap-2 px-8 py-4 bg-gold text-charcoal font-bold text-xs uppercase tracking-widest hover:bg-white transition-all duration-500 rounded-sm"
            >
              <Home size={16} />
              Return Home
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative Branding */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-30">
        <p className="font-display text-sm tracking-widest">
          PRIME<span className="text-gold">VENTURES</span>
        </p>
      </div>
    </div>
  );
};

export default NotFound;
