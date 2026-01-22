import { useState } from 'react';
import { useNavigate, useLocation, Location } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';

interface LoginLocationState {
  from: Location;
}

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const from =
    (location.state as LoginLocationState)?.from?.pathname || '/dashboard';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (error) {
      toast({
        title: 'Login failed',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'Logged in', description: 'Welcome back!' });
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-24 pb-16 flex items-center justify-center">
        <div className="w-full max-w-md px-6">
          <h1 className="font-display text-3xl mb-6 text-center">Log In</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block mb-1 font-medium">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input w-full px-4 py-3 bg-charcoal-light border border-border text-foreground font-body focus:border-gold focus:outline-none transition-colors"
                disabled={loading}
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input w-full px-4 py-3 bg-charcoal-light border border-border text-foreground font-body focus:border-gold focus:outline-none transition-colors"
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              className="w-full font-body text-sm font-medium px-8 py-4 bg-gold text-primary-foreground hover:bg-gold-light transition-all duration-300"
              disabled={loading}
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default LoginPage;
