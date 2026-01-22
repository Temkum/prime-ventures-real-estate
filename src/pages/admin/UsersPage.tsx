import { useQuery } from '@tanstack/react-query';
import { Loader2, UserCircle, Shield, ShieldCheck } from 'lucide-react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { RequireAdmin } from '@/components/RequireAdmin';
import { supabase } from '@/integrations/supabase/client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface UserWithRole {
  id: string;
  email: string;
  created_at: string;
  role: 'admin' | 'manager' | null;
}

/**
 * Fetches all users with their roles (admin-only).
 * Uses auth.users via an RPC or edge function would be ideal,
 * but for now we fetch from user_roles and show assigned users.
 */
async function fetchUsersWithRoles(): Promise<UserWithRole[]> {
  // Get all user roles
  const { data: roles, error } = await supabase
    .from('user_roles')
    .select('user_id, role, created_at');

  if (error) throw error;

  // Map to user format
  return (roles || []).map((r) => ({
    id: r.user_id,
    email: `User ${r.user_id.slice(0, 8)}...`, // Email not accessible without admin API
    created_at: r.created_at,
    role: r.role as 'admin' | 'manager',
  }));
}

const UsersPage = () => {
  const { data: users = [], isLoading, isError } = useQuery({
    queryKey: ['admin-users'],
    queryFn: fetchUsersWithRoles,
  });

  return (
    <RequireAdmin>
      <DashboardLayout
        title="Users"
        description="Manage user accounts and roles"
      >
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="animate-spin text-gold" size={48} />
          </div>
        ) : isError ? (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 text-center">
            <p className="text-red-400">Failed to load users. Please try again.</p>
          </div>
        ) : users.length === 0 ? (
          <div className="bg-charcoal-light border border-border rounded-xl p-8 text-center">
            <UserCircle className="mx-auto text-gray-600 mb-3" size={48} />
            <h3 className="text-lg font-medium mb-2">No Users with Assigned Roles</h3>
            <p className="text-gray-400 text-sm">
              Add roles to users via the database to see them here.
            </p>
          </div>
        ) : (
          <div className="bg-charcoal-light border border-border rounded-xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-gray-400">User ID</TableHead>
                  <TableHead className="text-gray-400">Role</TableHead>
                  <TableHead className="text-gray-400">Assigned</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="border-border">
                    <TableCell className="font-mono text-sm">
                      {user.id.slice(0, 8)}...{user.id.slice(-4)}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                          user.role === 'admin'
                            ? 'bg-gold/20 text-gold'
                            : 'bg-blue-500/20 text-blue-400'
                        }`}
                      >
                        {user.role === 'admin' ? (
                          <ShieldCheck size={14} />
                        ) : (
                          <Shield size={14} />
                        )}
                        {user.role}
                      </span>
                    </TableCell>
                    <TableCell className="text-gray-400">
                      {new Date(user.created_at).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </DashboardLayout>
    </RequireAdmin>
  );
};

export default UsersPage;
