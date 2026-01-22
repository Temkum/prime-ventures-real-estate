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
      <div className="flex justify-end mb-6"></div>

      {/* Properties List */}
      <UserProperties />
    </DashboardLayout>
  );
};

export default AdminPropertiesPage;
