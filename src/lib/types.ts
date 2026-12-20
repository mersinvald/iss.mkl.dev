import { z } from "zod";

export const coordinatesSchema = z.object({
  rightAscension: z.string(),
  declination: z.string()
});

export const equipmentSchema = z.object({
  telescope: z.string(),
  camera: z.string(),
  mount: z.string(),
  filters: z.array(z.string()).optional(),
  guiding: z.string().optional(),
  other: z.array(z.string()).optional()
});

// Translation schema for multilingual content
export const translationSchema = z.object({
  shortDescription: z.string().optional(),
  description: z.string().optional(),
  notes: z.string().optional()
});

// Simplified for local file system
export const observationSchema = z.object({
  id: z.string().uuid(),
  date: z.string().datetime(),
  location: z.object({
    name: z.string(),
    latitude: z.number(),
    longitude: z.number(),
    elevation: z.number().optional()
  }),
  equipment: z.object({
    telescope: z.string(),
    camera: z.string(),
    mount: z.string(),
    filters: z.array(z.string()).optional(),
    guiding: z.string().optional(),
    controller: z.string().optional(),
    other: z.array(z.string()).optional()
  }),
  conditions: z.object({
    seeing: z.number().min(1).max(5),
    transparency: z.number().min(1).max(5),
    moonPhase: z.number().min(0).max(100),
    temperature: z.number().optional(),
    humidity: z.number().optional()
  }),
  images: z.object({
    raw: z.string().optional(), // Path to raw file if stored
    processed: z.object({
      preview: z.string(), // Path relative to public/images/[designation]/[observation-date]/
      publish: z.string(),    // Path relative to public/images/[designation]/[observation-date]/
      full: z.string().optional(), // Path relative to public/images/[designation]/[observation-date]/
      raw: z.string().optional(), // Path relative to public/images/[designation]/[observation-date]/
      abstract: z.string().optional()
    })
  }),
  exposure: z.object({
    total: z.number(), // in seconds
    focal_length: z.number(),
    focal_ratio: z.string(),
    subFrames: z.array(z.object({
      duration: z.number(),
      count: z.number(),
      binning: z.number().optional(),
      gain: z.number().optional(),
      filter: z.string().optional(),
      resolution: z.object({
        width: z.number(),
        height: z.number()
      }).optional(),
      bitdepth: z.number().optional(),
      xpixsz: z.number().optional(),
      ypixsz: z.number().optional(),
      tempavg: z.number().optional(),
      focusavg: z.number().optional(),
      bayerpat: z.string().optional()
    }))
  }),
  processing: z.object({
    drizzle: z.string().optional(),
    software: z.string().optional()
  }).passthrough().optional(),
  processingDetails: z.string().optional(),
  translations: z.record(z.string(), translationSchema)
});

export const objectSchema = z.object({
  id: z.string().uuid(),
  designation: z.object({
    primary: z.string(), // e.g., "M31"
    alternates: z.array(z.string()) // e.g., ["NGC 224", "UGC 454"]
  }),
  name: z.string(),
  type: z.string(),
  categories: z.array(z.string()),
  coordinates: coordinatesSchema,
  constellation: z.string(),
  description: z.object({
    short: z.string().max(280),
    full: z.string()
  }),
  metadata: z.object({
    magnitude: z.number().optional(),
    size: z.string().optional(),
    distance: z.string().optional(),
    discoveredBy: z.string().optional(),
    discoveryDate: z.string().optional()
  }),
  observations: z.array(z.string().uuid()), // References to observation IDs
  lastModified: z.string().datetime(),
  translations: z.record(z.string(), translationSchema)
});

// Export types for use in components
export type Coordinates = z.infer<typeof coordinatesSchema>;
export type Equipment = z.infer<typeof equipmentSchema>;
export type Translation = z.infer<typeof translationSchema>;
export type Observation = z.infer<typeof observationSchema>;
export type DeepSkyObject = z.infer<typeof objectSchema>;
