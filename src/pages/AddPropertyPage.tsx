import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { AddPropertyForm } from '@/components/properties/AddPropertyForm';

const AddPropertyPage = () => (
  <DashboardLayout
    title="Add New Property"
    description="Create a new property listing"
  >
    {/* Breadcrumb */}
    <nav className="mb-6">
      <Link
        to="/admin/properties"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-gold transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Properties
      </Link>
    </nav>

    <AddPropertyForm mode="create" />
  </DashboardLayout>
);

export default AddPropertyPage;
