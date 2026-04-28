import { z } from 'zod';

export const userListItemSchema = z.object({
  id: z.string().min(1),
  firstName: z.string(),
  lastName: z.string(),
  fullName: z.string(),
  email: z.string(),
  phoneOriginal: z.string(),
  picture: z.string().min(1),
  pictureLarge: z.string().min(1),
  age: z.number().int().nonnegative(),
  country: z.string(),
  city: z.string(),
  streetLine: z.string(),
});

export type UserListItem = z.infer<typeof userListItemSchema>;

export type UserLocalState = {
  favorites: Record<string, boolean>;
  selectedIds: string[];
  localPhones: Record<string, string>;
};
