import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="py-12 md:py-16 bg-charcoal border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 md:gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#" className="inline-block mb-4">
              <span className="font-display text-xl font-semibold tracking-wide text-foreground">
                PRIME<span className="text-gold">VENTURES</span>
              </span>
              <span className="text-xs text-cream-muted holdings">
                {' '}
                HOLDINGS LTD
              </span>
            </a>
            <p className="font-body text-cream-muted text-sm max-w-sm leading-relaxed">
              Your trusted gateway to real estate success in Africa. We buy,
              sell, build, and help you invest wisely.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              <a
                href="#services"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Our Services
              </a>
              <a
                href="#properties"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Properties
              </a>
              <a
                href="#about"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                About Us
              </a>
              <a
                href="#contact"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Contact
              </a>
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
              <a
                href="#"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
              >
                Cookie Policy
              </a>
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
            <a
              href="#"
              className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
            >
              Twitter
            </a>
            <a
              href="#"
              className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
            >
              Instagram
            </a>
            <a
              href="#"
              className="font-body text-sm text-cream-muted hover:text-gold transition-colors"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
