import type { FC, ReactNode } from 'react';
import { ChefHat } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }) => (
  <div className="flex flex-col bg-desert-sand min-h-screen">
    {/* ── Header ─────────────────────────────────────────── */}
    <header className="top-0 z-50 sticky bg-dark-teal shadow-lg border-muted-teal/30 border-b">
      <div className="flex items-center gap-3 mx-auto px-4 py-4 max-w-6xl">
        <Link
          to="/"
          className="flex items-center gap-2 text-celadon hover:text-white transition-colors"
        >
          <ChefHat size={32} strokeWidth={1.8} />
          <span className="font-bold text-white text-2xl tracking-tight">
            Recipe Finder
          </span>
        </Link>
      </div>
    </header>

    {/* ── Main Content ──────────────────────────────────── */}
    <main className="flex-1 mx-auto px-4 py-8 w-full max-w-6xl">
      {children}
    </main>

    {/* ── Footer ─────────────────────────────────────────── */}
    <footer className="bg-dark-teal py-4 border-muted-teal/30 border-t text-celadon/70 text-sm text-center">
      Powered by DummyJSON &middot; Built with React &amp; Redux Saga
    </footer>
  </div>
);

export default Layout;
