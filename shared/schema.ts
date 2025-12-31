import { pgTable, text, serial, integer, boolean, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const exoplanets = pgTable("exoplanets", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  discoveryYear: integer("discovery_year").notNull(),
  distanceLightYears: real("distance_light_years").notNull(),
  type: text("type").notNull(), // e.g., "Gas Giant", "Super Earth"
  radius: text("radius").notNull(), // text to allow units like "1.2 x Jupiter"
  mass: text("mass").notNull(),
  imageUrl: text("image_url"),
  hasRings: boolean("has_rings").default(false),
});

export const insertExoplanetSchema = createInsertSchema(exoplanets).omit({ id: true });

export type Exoplanet = typeof exoplanets.$inferSelect;
export type InsertExoplanet = z.infer<typeof insertExoplanetSchema>;
