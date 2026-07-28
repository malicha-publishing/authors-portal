import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/hooks/auth/use-auth';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <div className="flex min-h-screen bg-background">
        <main className="flex-1 flex items-center justify-center p-4">
          {children}
        </main>
        <Toaster />
      </div>
    </AuthProvider>
  );
}