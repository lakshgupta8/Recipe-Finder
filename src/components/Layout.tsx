import type { FC, ReactNode } from "react";
import { Search, ChefHat, Menu, Bookmark, BookOpen } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useRecipes } from "../hooks/useRecipes";

interface LayoutProps {
  children: ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }) => {
  const { search } = useRecipes();
  const navigate = useNavigate();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      search(e.currentTarget.value);
      navigate("/");
    }
  };

  return (
    <div className="flex flex-col bg-background pb-24 md:pb-0 min-h-dvh font-sans text-on-background">
      {/* ── Header ─────────────────────────────────────────── */}
      <header className="top-0 z-50 fixed bg-background/80 shadow-on-background/5 shadow-sm backdrop-blur-md border-none w-full transition-colors">
        <div className="flex justify-between items-center mx-auto px-6 w-full max-w-7xl h-16">
          <div className="flex items-center gap-4">
            <button className="hover:opacity-80 active:scale-95 transition-opacity duration-200">
              <Menu className="text-white" size={24} />
            </button>
            <Link to="/" className="flex items-center gap-2">
              <img src="/logo.png" alt="Recipe Finder Logo" className="rounded-md w-12 h-12 object-contain" />
              <h1 className="font-serif font-bold text-white text-2xl italic tracking-tight">Recipe Finder</h1>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-surface-container-low px-4 py-2 border rounded-full border-outline-variant/15">
              <Search className="mr-2 text-outline w-4 h-4 text-sm" />
              <input
                className="bg-transparent border-none outline-none focus:ring-0 w-48 font-sans text-sm"
                placeholder="Search recipes..."
                type="text"
                onKeyDown={handleKeyDown}
              />
            </div>
            <button className="md:hidden">
              <Search className="w-6 h-6 text-primary-container" />
            </button>
            <div className="flex justify-center items-center bg-surface-container-highest rounded-full w-8 h-8 overflow-hidden text-primary-container">
              <ChefHat size={18} />
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Content ──────────────────────────────────── */}
      <main className="flex-1 mx-auto pt-16 w-full">
        {children}
      </main>

      {/* ── Mobile Bottom Navigation ─────────────────────── */}
      <nav className="md:hidden bottom-0 left-0 z-50 fixed flex justify-around items-center bg-background/90 shadow-[0_-8px_32px_rgba(40,24,10,0.06)] backdrop-blur-lg px-4 pb-2 rounded-t-3xl w-full h-20">
        <Link to="/" className="flex flex-col justify-center items-center bg-primary-container mb-1 rounded-full w-12 h-12 text-white active:scale-90 transition-transform">
          <ChefHat size={20} />
        </Link>
        <button className="flex flex-col justify-center items-center text-primary-container/50 hover:text-primary-container transition-colors">
          <Search size={20} className="mb-1" />
          <span className="font-sans font-bold text-[10px] uppercase tracking-widest">Explore</span>
        </button>
        <button className="flex flex-col justify-center items-center text-primary-container/50 hover:text-primary-container transition-colors">
          <Bookmark size={20} className="mb-1" />
          <span className="font-sans font-bold text-[10px] uppercase tracking-widest">Saved</span>
        </button>
        <button className="flex flex-col justify-center items-center text-primary-container/50 hover:text-primary-container transition-colors">
          <BookOpen size={20} className="mb-1" />
          <span className="font-sans font-bold text-[10px] uppercase tracking-widest">Journal</span>
        </button>
      </nav>
    </div>
  );
};

export default Layout;
