import { Link, useLocation } from "wouter";
import { Telescope } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();

  const getLinkClass = (path: string) => {
    const isActive = location === path;
    return `
      px-4 py-2 text-sm font-semibold tracking-widest uppercase transition-all duration-300
      ${isActive 
        ? "text-primary border-b-2 border-primary neon-text" 
        : "text-muted-foreground hover:text-white hover:border-b-2 hover:border-white/20"}
    `;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-3 group cursor-pointer">
            <div className="p-2 rounded-full bg-primary/10 border border-primary/20 group-hover:border-primary/50 transition-colors">
              <Telescope className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xl font-display font-bold text-white tracking-widest group-hover:neon-text transition-all">
              EXO<span className="text-primary">SCOPE</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className={getLinkClass("/")}>Catalogue</Link>
            <Link href="/about" className={getLinkClass("/about")}>Mission</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
