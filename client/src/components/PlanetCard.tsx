import { Link } from "wouter";
import { ArrowRight, Ruler, Weight, Calendar } from "lucide-react";
import type { Exoplanet } from "@shared/schema";

interface PlanetCardProps {
  planet: Exoplanet;
}

export function PlanetCard({ planet }: PlanetCardProps) {
  return (
    <Link href={`/planet/${planet.id}`}>
      <div className="group relative h-full bg-card/40 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden cursor-pointer hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_-5px_rgba(0,255,255,0.2)]">
        {/* Top Image Area */}
        <div className="relative h-48 w-full overflow-hidden bg-black/50">
          {planet.imageUrl ? (
            <img 
              src={planet.imageUrl} 
              alt={planet.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
            />
          ) : (
             // Fallback visualization if no image
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 shadow-[0_0_40px_rgba(0,255,255,0.3)] group-hover:shadow-[0_0_60px_rgba(0,255,255,0.6)] transition-all duration-500" />
            </div>
          )}
          
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider text-primary">
            {planet.type}
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6">
          <h3 className="text-2xl font-bold font-display text-white mb-2 group-hover:text-primary transition-colors">
            {planet.name}
          </h3>
          
          <p className="text-muted-foreground text-sm line-clamp-2 mb-6 h-10">
            {planet.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-6 text-xs text-gray-400">
            <div className="flex items-center space-x-2">
              <Ruler className="w-4 h-4 text-primary/70" />
              <span>{planet.radius}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Weight className="w-4 h-4 text-secondary/70" />
              <span>{planet.mass}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-accent/70" />
              <span>Discovered {planet.discoveryYear}</span>
            </div>
          </div>

          <div className="flex items-center text-primary text-sm font-bold tracking-widest uppercase mt-auto group-hover:gap-2 transition-all">
            <span>Explore Data</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
        
        {/* Decorative corner accent */}
        <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-primary/10 to-transparent rounded-tl-3xl -z-10 group-hover:from-primary/20 transition-all" />
      </div>
    </Link>
  );
}
