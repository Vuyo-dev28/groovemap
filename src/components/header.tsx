import Link from 'next/link';
import { GrooveFinderLogo } from '@/components/icons';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center max-w-7xl mx-auto">
        <Link href="/" className="flex items-center space-x-2">
          <GrooveFinderLogo className="h-8 w-8 text-primary drop-shadow-[0_0_5px_hsl(var(--primary))] transition-all duration-300 hover:drop-shadow-[0_0_10px_hsl(var(--primary))]" />
          <span className="font-bold text-xl tracking-wider">GrooveFinder</span>
        </Link>
      </div>
    </header>
  );
}
