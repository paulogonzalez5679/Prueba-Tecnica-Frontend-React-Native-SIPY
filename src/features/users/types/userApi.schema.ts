import { z } from 'zod';

/** Campos mínimos que consume la app desde randomuser.me (el resto se ignora). */
export const randomUserResultSchema = z
  .object({
    login: z.object({ uuid: z.string() }).passthrough(),
    name: z.object({
      title: z.string().optional(),
      first: z.string(),
      last: z.string(),
    }),
    email: z.string(),
    phone: z.string(),
    cell: z.string(),
    picture: z.object({
      large: z.string(),
      medium: z.string(),
      thumbnail: z.string().optional(),
    }),
    dob: z.object({
      date: z.string().optional(),
      age: z.coerce.number(),
    }),
    location: z.object({
      street: z.object({
        number: z.coerce.number(),
        name: z.string(),
      }),
      city: z.string(),
      country: z.string(),
    }),
  })
  .passthrough();

export const randomUserResponseSchema = z.object({
  results: z.array(randomUserResultSchema).min(1),
});

export type RandomUserResultParsed = z.infer<typeof randomUserResultSchema>;
