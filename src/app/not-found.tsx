import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, Search, RefreshCw } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-8 flex items-center justify-center gap-2">
        <Search className="h-12 w-12 text-muted-foreground/50" />
        <span className="text-9xl font-bold text-muted-foreground/20">404</span>
        <RefreshCw className="h-12 w-12 text-muted-foreground/50 animate-spin" />
      </div>
      <h1 className="mb-4 text-3xl font-bold tracking-tight">Page Not Found</h1>
      <p className="mb-8 text-lg text-muted-foreground max-w-md">
        Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/">
          <Button size="lg" className="gap-2">
            <Home className="h-4 w-4" />
            Go Home
          </Button>
        </Link>
        <Button variant="outline" size="lg" onClick={() => window.history.back()}>
          Go Back
        </Button>
      </div>
    </div>
  );
}