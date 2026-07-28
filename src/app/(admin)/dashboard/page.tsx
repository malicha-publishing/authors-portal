import { Metadata } from 'next';
import { AdminDashboard } from '@/components/feature/admin/dashboard';

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  description: 'Administrative dashboard for platform management',
};

export default function AdminDashboardPage() {
  return <AdminDashboard />;
}