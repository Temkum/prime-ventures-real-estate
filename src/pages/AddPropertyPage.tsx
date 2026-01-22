import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { RequireAuth } from '@/components/RequireAuth';
import { AddPropertyForm } from '@/components/properties/AddPropertyForm';

const AddPropertyPage = () => (
  <RequireAuth>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-24 pb-16 container mx-auto px-6">
        {/* Breadcrumb Navigation */}
        <nav className="mb-6">
          <Link
            to="/admin/dashboard"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-gold transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
        </nav>

        <h1 className="font-display text-3xl mb-8">Add New Property</h1>
        <AddPropertyForm mode="create" />
      </main>
      <Footer />
      <BackToTop />
    </div>
  </RequireAuth>
);

export default AddPropertyPage;
