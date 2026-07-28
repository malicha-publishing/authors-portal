'use client';

import { AuthProvider } from '@/hooks/auth/use-auth';
import { Sidebar } from '@/components/layout/sidebar';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils/cn';
import { ReactNode, useState } from 'react';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <AuthProvider>
      <div className="min-h-screen bg-background">
        <Sidebar 
          variant="admin" 
          collapsed={sidebarCollapsed} 
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <div className={cn(
          'min-h-screen transition-all duration-200 lg:ml-16',
          sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'
        )}>
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
        <Toaster />
      </div>
    </AuthProvider>
  );
}