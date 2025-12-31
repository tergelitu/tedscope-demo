import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// Helper to parse responses safely with Zod
function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

// GET /api/exoplanets
export function useExoplanets() {
  return useQuery({
    queryKey: [api.exoplanets.list.path],
    queryFn: async () => {
      const res = await fetch(api.exoplanets.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch exoplanets");
      const data = await res.json();
      return parseWithLogging(api.exoplanets.list.responses[200], data, "exoplanets.list");
    },
  });
}

// GET /api/exoplanets/:id
export function useExoplanet(id: number) {
  return useQuery({
    queryKey: [api.exoplanets.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.exoplanets.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch exoplanet");
      const data = await res.json();
      return parseWithLogging(api.exoplanets.get.responses[200], data, "exoplanets.get");
    },
    enabled: !isNaN(id),
  });
}
