import { z } from "zod";


// REGISTER
export const registerSchema = z.object({

  name: z
    .string()
    .min(2, "Name is required"),

  email: z
    .string()
    .email("Invalid email"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),

});


// LOGIN
export const loginSchema = z.object({

  email: z
    .string()
    .email("Invalid email"),

  password: z
    .string()
    .min(6, "Password required"),

});