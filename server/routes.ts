import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existing = await storage.getExoplanets();
  if (existing.length === 0) {
    await storage.createExoplanet({
      name: "J1407b",
      description: "J1407b is a substellar object, either a large gas giant or a brown dwarf, with a massive ring system - about 200 times larger than Saturn's rings.",
      discoveryYear: 2012,
      distanceLightYears: 434,
      type: "Gas Giant / Brown Dwarf",
      radius: "13-26 x Jupiter",
      mass: "10-40 x Jupiter",
      hasRings: true,
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/J1407b_rings_scale.jpg/1280px-J1407b_rings_scale.jpg"
    });
    
    await storage.createExoplanet({
      name: "Kepler-452b",
      description: "Known as 'Earth's Cousin', it is the first near-Earth-size planet orbiting in the habitable zone of a star very similar to the Sun.",
      discoveryYear: 2015,
      distanceLightYears: 1400,
      type: "Super Earth",
      radius: "1.6 x Earth",
      mass: "5 x Earth",
      hasRings: false,
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Kepler-452b_artist_concept_2.jpg/1280px-Kepler-452b_artist_concept_2.jpg"
    });

    await storage.createExoplanet({
      name: "Proxima Centauri b",
      description: "The closest known exoplanet to the Solar System, orbiting within the habitable zone of the red dwarf star Proxima Centauri.",
      discoveryYear: 2016,
      distanceLightYears: 4.2,
      type: "Super Earth",
      radius: "1.1 x Earth",
      mass: "1.3 x Earth",
      hasRings: false,
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Exoplanet_Proxima_Centauri_b_Artist_Impression.jpg/1280px-Exoplanet_Proxima_Centauri_b_Artist_Impression.jpg"
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed the DB on startup
  seedDatabase();

  app.get(api.exoplanets.list.path, async (req, res) => {
    const planets = await storage.getExoplanets();
    res.json(planets);
  });

  app.get(api.exoplanets.get.path, async (req, res) => {
    const planet = await storage.getExoplanet(Number(req.params.id));
    if (!planet) {
      return res.status(404).json({ message: 'Exoplanet not found' });
    }
    res.json(planet);
  });

  return httpServer;
}
