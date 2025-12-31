import { db } from "./db";
import { exoplanets, type InsertExoplanet, type Exoplanet } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getExoplanets(): Promise<Exoplanet[]>;
  getExoplanet(id: number): Promise<Exoplanet | undefined>;
  createExoplanet(planet: InsertExoplanet): Promise<Exoplanet>;
}

export class DatabaseStorage implements IStorage {
  async getExoplanets(): Promise<Exoplanet[]> {
    return await db.select().from(exoplanets);
  }

  async getExoplanet(id: number): Promise<Exoplanet | undefined> {
    const [planet] = await db.select().from(exoplanets).where(eq(exoplanets.id, id));
    return planet;
  }

  async createExoplanet(planet: InsertExoplanet): Promise<Exoplanet> {
    const [newPlanet] = await db.insert(exoplanets).values(planet).returning();
    return newPlanet;
  }
}

export const storage = new DatabaseStorage();
