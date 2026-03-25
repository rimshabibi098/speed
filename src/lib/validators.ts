import { z } from "zod";

// --- 1. Categories Array ---
export const CAR_CATEGORIES = ["Supercar", "Luxury", "Electric", "SUV", "Sports"] as const;

// --- 2. Car/Product Validation Schema ---
export const CarSchema = z.object({
  name: z.string().min(2, "Car name zaroori hai"),
  model: z.string().min(4, "Model year ya name sahi likhein"),
  price: z.coerce.number().positive("Price zero se zyada honi chahiye"),
  
  // FIXED: z.enum ke second argument mein sirf string ya simple object chalta hai
  // Agar complex errors nahi chal rahe, toh simple string message use karein
  category: z.enum(CAR_CATEGORIES, {
    error: "Sahi luxury category select karein", 
  } as any), // 'as any' yahan TypeScript ko chup karwane ka aakhri rasta hai
  
  image: z.string().url("Sahi image URL dalo"),
  speed: z.string().min(1, "Top speed batana zaroori hai"),
  engine: z.string().min(1, "Engine details dalo"),
  description: z.string().min(10, "Description thodi lambi likhein").optional(),
});

// --- Types Export ---
export type CarInput = z.infer<typeof CarSchema>;