import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowLeft } from 'lucide-react';
import { RequireAuth } from '@/components/RequireAuth';
import UserProperties from '@/components/properties/UserProperties';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';

const UserPropertiesPage = () => {
  return (
    <RequireAuth>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-24 pb-16">
          <div className="container mx-auto px-6">
            {/* Breadcrumb */}
            <nav className="mb-6">
              <Link
                to="/admin/dashboard"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-gold transition-colors"
              >
                <ArrowLeft size={16} />
                Back to Dashboard
              </Link>
            </nav>

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="font-display text-3xl mb-2">My Properties</h1>
                <p className="text-gray-400">
                  Manage and track all your property listings in one place
                </p>
              </div>
              <Link
                to="/admin/properties/new"
                className="inline-flex items-center justify-center gap-2 bg-gold text-charcoal px-6 py-3 rounded-lg font-bold hover:scale-105 transition-transform"
              >
                <Plus size={20} />
                Add New Property
              </Link>
            </div>

            {/* Properties List */}
            <UserProperties />
          </div>
        </main>
        <Footer />
        <BackToTop />
      </div>
    </RequireAuth>
  );
};

export default UserPropertiesPage;
