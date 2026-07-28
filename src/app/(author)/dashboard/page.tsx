import { Metadata } from 'next';
import { AuthorDashboard } from '@/components/feature/author/dashboard';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Your author dashboard - overview of manuscripts, projects, and payments',
};

export default function DashboardPage() {
  return <AuthorDashboard />;
}