import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  Users,
  LayoutDashboard,
  Settings,
  LogOut,
  Menu,
  Search,
  Loader2,
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useUserRole } from '@/hooks/useUserRole';
import { useToast } from '@/hooks/use-toast';
import { RequireAuth } from '@/components/RequireAuth';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  description?: string;
}

/**
 * Shared layout for all admin/dashboard pages.
 * Includes sidebar navigation, header, and logout functionality.
 */
export function DashboardLayout({ children, title, description }: DashboardLayoutProps) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const { isAdmin, role } = useUserRole();

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
    { label: 'My Properties', icon: Home, path: '/admin/properties' },
    ...(isAdmin ? [{ label: 'Users', icon: Users, path: '/admin/users' }] : []),
    { label: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        toast({
          title: 'Logout failed',
          description: error.message,
          variant: 'destructive',
        });
      } else {
        toast({ title: 'Logged out', description: 'See you next time!' });
        navigate('/admin/login', { replace: true });
      }
    } catch (err) {
      toast({
        title: 'Logout failed',
        description: 'An unexpected error occurred',
        variant: 'destructive',
      });
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <RequireAuth>
      <div className="min-h-screen bg-charcoal flex overflow-hidden text-foreground">
        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`
            fixed inset-y-0 left-0 z-50 w-64 bg-charcoal-light border-r border-border 
            transition-transform duration-300 lg:static lg:translate-x-0
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          `}
        >
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="p-6 flex items-center gap-3">
              <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center">
                <Home className="text-charcoal" size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight">
                REALTY<span className="text-gold">OS</span>
              </span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    location.pathname === item.path
                      ? 'bg-gold text-charcoal'
                      : 'hover:bg-white/5 text-gray-400'
                  }`}
                >
                  <item.icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* Logout Button */}
            <div className="p-4 border-t border-border">
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex items-center gap-3 w-full px-4 py-3 text-gray-400 hover:text-red-400 transition-colors disabled:opacity-50"
              >
                {loggingOut ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <LogOut size={20} />
                )}
                <span>{loggingOut ? 'Logging out...' : 'Logout'}</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Top Header */}
          <header className="h-16 flex items-center justify-between px-6 bg-charcoal-light border-b border-border">
            <button
              className="lg:hidden text-gray-400"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>

            <div className="relative max-w-md w-full hidden md:block">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                size={18}
              />
              <input
                type="text"
                placeholder="Search properties..."
                className="w-full bg-charcoal border border-border rounded-full py-2 pl-10 pr-4 focus:ring-1 focus:ring-gold outline-none"
              />
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium leading-none">
                  {user?.email?.split('@')[0] || 'User'}
                </p>
                <p className="text-xs text-gray-500 capitalize">
                  {role || 'User'}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-border border border-gold/50 flex items-center justify-center overflow-hidden">
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.email?.split('@')[0] || 'User')}&background=D4AF37&color=fff`}
                  alt="avatar"
                />
              </div>
            </div>
          </header>

          {/* Scrollable Viewport */}
          <main className="flex-1 overflow-y-auto p-6 bg-charcoal">
            <div className="max-w-7xl mx-auto">
              {/* Page Title */}
              <div className="mb-8">
                <h1 className="text-2xl font-bold mb-2">{title}</h1>
                {description && <p className="text-gray-400">{description}</p>}
              </div>

              {children}
            </div>
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}
