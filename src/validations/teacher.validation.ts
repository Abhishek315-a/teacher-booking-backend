import { z } from "zod";

export const createTeacherSchema = z.object({
  body: z.object({
    fullName: z.string().trim().min(3),
    email: z.string().email(),
    specialization: z.string().min(2),
    experience: z.number().min(0),
  }),
});