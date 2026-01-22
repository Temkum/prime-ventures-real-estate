import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import UserProperties from '@/components/properties/UserProperties';

const AdminPropertiesPage = () => {
  return (
    <DashboardLayout
      title="My Properties"
      description="Manage and track all your property listings in one place"
    >
      {/* Add Property Button */}
      <div className="flex justify-end mb-6">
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
    </DashboardLayout>
  );
};

export default AdminPropertiesPage;
