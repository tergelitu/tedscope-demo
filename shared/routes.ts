import { z } from 'zod';
import { insertExoplanetSchema, exoplanets } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  exoplanets: {
    list: {
      method: 'GET' as const,
      path: '/api/exoplanets',
      responses: {
        200: z.array(z.custom<typeof exoplanets.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/exoplanets/:id',
      responses: {
        200: z.custom<typeof exoplanets.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
