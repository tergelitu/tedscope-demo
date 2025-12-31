import { useExoplanets } from "@/hooks/use-exoplanets";
import { Navigation } from "@/components/Navigation";
import { PlanetCard } from "@/components/PlanetCard";
import { Loader2, Sparkles } from "lucide-react";

export default function Home() {
  const { data: planets, isLoading, error } = useExoplanets();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Abstract background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-bold tracking-widest uppercase mb-6 animate-fade-in-up">
            <Sparkles className="w-3 h-3 mr-2" />
            Discover New Worlds
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 leading-tight tracking-tight">
            THE EXOPLANET <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-300 to-secondary">ARCHIVE</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg md:text-xl font-light leading-relaxed">
            Explore the strangest worlds in our galaxy. From super-Earths to hot Jupiters, 
            witness the diversity of the cosmos through data and visualization.
          </p>
        </div>
      </section>

      {/* Grid Section */}
      <section className="py-20 bg-black/20 backdrop-blur-sm border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-white">Featured Planets</h2>
              <p className="text-muted-foreground mt-2">Select a celestial body to initiate simulation.</p>
            </div>
            <div className="hidden md:block text-xs font-mono text-gray-500 border border-gray-800 px-3 py-1 rounded">
              {planets?.length || 0} OBJECTS FOUND
            </div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-32">
              <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="text-muted-foreground animate-pulse tracking-widest uppercase text-sm">Initializing Sensor Array...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20 border border-destructive/20 bg-destructive/5 rounded-xl">
              <p className="text-destructive text-lg font-bold">Signal Lost</p>
              <p className="text-muted-foreground mt-2">Unable to retrieve planetary data.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {planets?.map((planet) => (
                <PlanetCard key={planet.id} planet={planet} />
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center opacity-50 text-sm">
          <p className="font-mono">EST. 2024 // EXOSCOPE INITIATIVE</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             <span>DATA SOURCE: NASA EXOPLANET ARCHIVE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
