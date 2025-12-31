import { useRoute, Link } from "wouter";
import { useExoplanet } from "@/hooks/use-exoplanets";
import { Navigation } from "@/components/Navigation";
import { J1407bScene } from "@/components/J1407bScene";
import { Loader2, ArrowLeft, Ruler, Weight, Calendar, Info, Telescope } from "lucide-react";
import { motion } from "framer-motion";

export default function PlanetDetail() {
  const [, params] = useRoute("/planet/:id");
  const id = parseInt(params?.id || "0");
  const { data: planet, isLoading, error } = useExoplanet(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <Loader2 className="w-16 h-16 text-primary animate-spin mb-6" />
        <h2 className="text-2xl font-display text-white animate-pulse">Loading Simulation...</h2>
      </div>
    );
  }

  if (error || !planet) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center">
        <h1 className="text-4xl font-display text-destructive mb-4">404 - Planetary Body Not Found</h1>
        <p className="text-muted-foreground mb-8">The requested coordinates point to empty space.</p>
        <Link href="/" className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-bold tracking-wider transition-colors">
          Return to Catalogue
        </Link>
      </div>
    );
  }

  // Special handling for J1407b to show 3D scene
  const isJ1407b = planet.name.toLowerCase().includes("j1407");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main className="pt-20">
        {/* Top Visual Section - 3D or Image */}
        <div className="relative w-full h-[60vh] bg-black border-b border-white/10">
          <Link href="/" className="absolute top-6 left-6 z-20 flex items-center space-x-2 text-white/70 hover:text-white bg-black/50 hover:bg-black/80 px-4 py-2 rounded-full backdrop-blur-md transition-all border border-white/10 hover:border-white/30">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-bold tracking-widest uppercase">Back to Catalogue</span>
          </Link>

          {isJ1407b ? (
            <div className="w-full h-full animate-fade-in">
              <J1407bScene />
            </div>
          ) : (
            <div className="relative w-full h-full">
              {planet.imageUrl ? (
                <img src={planet.imageUrl} alt={planet.name} className="w-full h-full object-cover opacity-80" />
              ) : (
                <div className="w-full h-full bg-gradient-to-b from-slate-900 to-black flex items-center justify-center">
                   <Telescope className="w-32 h-32 text-white/10" />
                </div>
              )}
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
                 <h1 className="text-5xl md:text-7xl font-display font-bold text-white drop-shadow-2xl">
                   {planet.name}
                 </h1>
                 <p className="text-primary font-mono text-xl mt-2 tracking-widest uppercase">
                   {planet.type}
                 </p>
              </div>
            </div>
          )}
        </div>

        {/* Data Grid Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Description */}
            <div className="lg:col-span-8 space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-card/30 border border-white/10 rounded-2xl p-8 backdrop-blur-sm"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <Info className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-display font-bold text-white">System Overview</h2>
                </div>
                <p className="text-lg leading-relaxed text-gray-300 font-light">
                  {planet.description}
                </p>
              </motion.div>

              {/* Only show this hint if it's NOT the 3D scene (since scene handles it itself) */}
              {!isJ1407b && (
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 flex items-start space-x-4">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <Telescope className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Observation Note</h4>
                    <p className="text-sm text-muted-foreground">
                      Visual representation is artistic interpretation based on available spectrographic data. 
                      Actual appearance may vary due to atmospheric composition and stellar illumination.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Stats */}
            <div className="lg:col-span-4 space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-card/20 border border-white/10 rounded-xl p-6 hover:border-primary/40 transition-colors"
              >
                <h3 className="text-sm font-mono text-gray-500 mb-6 uppercase tracking-widest border-b border-white/5 pb-2">Planetary Metrics</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-gray-300">
                      <Ruler className="w-5 h-5 text-secondary" />
                      <span>Radius</span>
                    </div>
                    <span className="font-display font-bold text-xl text-white">{planet.radius}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-gray-300">
                      <Weight className="w-5 h-5 text-accent" />
                      <span>Mass</span>
                    </div>
                    <span className="font-display font-bold text-xl text-white">{planet.mass}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-gray-300">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span>Discovery</span>
                    </div>
                    <span className="font-display font-bold text-xl text-white">{planet.discoveryYear}</span>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="text-gray-400 text-sm">Distance</div>
                    <span className="font-mono text-primary">{planet.distanceLightYears} LY</span>
                  </div>
                </div>
              </motion.div>
              
              {isJ1407b && (
                <div className="p-6 rounded-xl bg-gradient-to-br from-purple-900/40 to-black border border-purple-500/30">
                  <h3 className="text-purple-400 font-display font-bold mb-2">Ring System Detected</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    This planet features a ring system approximately 200 times larger than Saturn's rings. 
                    If J1407b replaced Saturn in our solar system, its rings would be visible from Earth 
                    many times larger than the full moon.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
