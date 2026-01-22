import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isLoginPage = location.pathname === '/admin/login';

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Properties', href: '#properties' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-xl md:text-2xl font-semibold tracking-wide text-foreground">
              PRIME<span className="text-gold">VENTURES</span>
            </span>
            <span className="text-xs text-cream-muted mt-2 holdings">
              HOLDINGS LTD
            </span>
          </Link>

          {/* Desktop Navigation */}
          {!isLoginPage && (
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) =>
                link.href.startsWith('/') ? (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="font-body text-sm font-medium text-cream-muted hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    className="font-body text-sm font-medium text-cream-muted hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                ),
              )}
              <a
                href="#contact"
                className="font-body text-sm font-medium px-5 py-2.5 border border-gold text-gold hover:bg-gold hover:text-primary-foreground transition-all duration-300"
              >
                Get Started
              </a>
            </nav>
          )}

          {/* Mobile Menu Button */}
          {!isLoginPage && (
            <button
              className="md:hidden text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>

        {/* Mobile Navigation */}
        {!isLoginPage && isMenuOpen && (
          <nav className="md:hidden pt-6 pb-4 border-t border-border mt-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) =>
                link.href.startsWith('/') ? (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="font-body text-base text-cream-muted hover:text-gold transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    className="font-body text-base text-cream-muted hover:text-gold transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ),
              )}
              <a
                href="#contact"
                className="font-body text-sm font-medium px-5 py-2.5 border border-gold text-gold hover:bg-gold hover:text-primary-foreground transition-all duration-300 text-center mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
