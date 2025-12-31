import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-foreground relative overflow-hidden">
      {/* Background effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-destructive/10 via-background to-background" />

      <div className="relative z-10 text-center px-4">
        <div className="mb-6 flex justify-center">
          <div className="p-4 rounded-full bg-destructive/10 border border-destructive/20 animate-pulse">
            <AlertTriangle className="w-12 h-12 text-destructive" />
          </div>
        </div>
        
        <h1 className="text-6xl font-display font-bold text-white mb-2 tracking-tight">404</h1>
        <h2 className="text-2xl font-body text-gray-400 mb-8 uppercase tracking-widest">Trajectory Error</h2>
        
        <p className="max-w-md mx-auto text-muted-foreground mb-8">
          The navigation computer cannot calculate a route to the requested coordinates. 
          The sector may be unexplored or restricted.
        </p>

        <Link href="/">
          <button className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest rounded hover:bg-primary hover:scale-105 transition-all duration-300">
            Re-align Sensors
          </button>
        </Link>
      </div>
    </div>
  );
}
