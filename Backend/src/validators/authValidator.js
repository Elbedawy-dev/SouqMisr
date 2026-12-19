import { z } from "zod";
 
export const registerSchema = z.object({
    name: z.string().trim().min(2, "Name is too short"),
    email: z.string().trim().toLowerCase().email("Invalid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    phone: z.string().trim().regex(/^01[0125][0-9]{8}$/, "Invalid phone number"),
})