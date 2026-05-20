import { z } from "zod";

export const leadSchema = z.object({

  name: z.string().min(2),

  email: z.string().email(),

  phone: z.string().min(10),

  company: z.string().min(2),

  source: z.string(),

  status: z.string(),

  priority: z.string(),

  notes: z.string().optional(),

});