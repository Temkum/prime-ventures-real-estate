import { Link, NavLink } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="py-12 md:py-16 bg-charcoal border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 md:gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <NavLink to="/" className="inline-block mb-4">
              <span className="font-display text-xl font-semibold tracking-wide text-foreground">
                PRIME<span className="text-gold">VENTURES</span>
              </span>
              <span className="text-xs text-cream-muted holdings">
                {' '}
                HOLDINGS LTD
              </span>
            </NavLink>
            <p className="font-body text-cream-muted text-sm max-w-sm leading-relaxed">
              Your trusted gateway to real estate success in Africa. We buy,
              sell, build, and help you invest wisely.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              <Link
                to="#services"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Our Services
              </Link>
              <NavLink
                to="/properties"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Properties
              </NavLink>
              <NavLink
                to="/about"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                About Us
              </NavLink>
              <NavLink
                to="/contact"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Contact
              </NavLink>
              <Link
                to="/admin/dashboard"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Dashboard
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display text-lg mb-4">Legal</h4>
            <nav className="flex flex-col gap-3">
              <NavLink
                to="/privacy"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Privacy Policy
              </NavLink>
              <NavLink
                to="/terms"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Terms of Service
              </NavLink>
              <NavLink
                to="/cookie"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Cookie Policy
              </NavLink>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm text-cream-muted">
            © {new Date().getFullYear()} Prime Ventures Holdings Ltd. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <NavLink
              to="/"
              className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
            >
              LinkedIn
            </NavLink>
            <NavLink
              to="#"
              className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
            >
              Twitter
            </NavLink>
            <NavLink
              to="#"
              className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
            >
              Instagram
            </NavLink>
            <NavLink
              to="#"
              className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
            >
              TikTok
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
