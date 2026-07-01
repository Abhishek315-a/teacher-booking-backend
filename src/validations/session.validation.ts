import { z } from "zod";

export const createSessionSchema = z.object({
  body: z.object({
    teacherId: z.string(),
    startTime: z.string().datetime(),
    endTime: z.string().datetime(),
  }),
});

export const bookSessionSchema = z.object({
  body: z.object({
    userId: z.string(),
  }),
  params: z.object({
    id: z.string(),
  }),
});

export const completeSessionSchema = z.object({
  params: z.object({
    id: z.string(),
  }),
});

export const availableSessionSchema = z.object({
  query: z.object({
    dateTimestamp: z.string(),
  }),
});

export const userSessionSchema = z.object({
  params: z.object({
    id: z.string(),
  }),
});