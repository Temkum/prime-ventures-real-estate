import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, Menu, X } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isLoginPage = location.pathname === '/admin/login';

  const navLinks = [
    { label: 'Services', href: '/services' },
    { label: 'Properties', href: '/properties' },
    { label: 'About', href: '/about' },
    { label: 'Team', href: '/team' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] sm:w-[95%] max-w-7xl">
      <nav className="bg-white/90 backdrop-blur-md border border-gray-200 px-5 sm:px-8 py-3.5 sm:py-4 rounded-full flex items-center justify-between shadow-lg">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <Building2 className="w-8 h-8 text-gold md:hidden" />
          <span className="hidden md:block font-serif text-xl sm:text-2xl tracking-tight text-gray-900 whitespace-nowrap">
            PRIME<span className="text-gold italic font-light">VENTURES</span>
          </span>
        </Link>

        {/* Desktop nav + Inquire button */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-xs uppercase tracking-[0.18em] text-gray-700 hover:text-gold transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link to={'/contact'}>
            <Button
              size="sm"
              className="bg-gold hover:bg-amber-500 text-black rounded-full px-5 sm:px-6 text-xs uppercase tracking-wider font-semibold shadow-sm"
            >
              Inquire
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-700 p-1 -mr-1"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu dropdown */}
      {isMenuOpen && (
        <div className="md:hidden mt-3 px-5">
          <div className="bg-white/95 backdrop-blur-lg border border-gray-200 rounded-2xl py-5 px-6 shadow-lg">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-sm uppercase tracking-wider text-gray-700 hover:text-gold transition-colors py-1.5"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`https://wa.me/23767496782`}
                target="_blank"
                rel="noreferrer"
              >
                <Button className="bg-gold hover:bg-amber-500 text-black rounded-full py-5.5 mt-2 text-sm uppercase tracking-wider font-semibold">
                  Inquire
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
