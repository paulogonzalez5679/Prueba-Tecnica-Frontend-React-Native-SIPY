import { USERS_API_URL } from '../../../config/env';
import { randomUserResponseSchema } from '../types/userApi.schema';
import type { RandomUserResultParsed } from '../types/userApi.schema';
import { userListItemSchema } from '../types/user.types';
import type { UserListItem } from '../types/user.types';

function mapResult(r: RandomUserResultParsed): UserListItem {
  const { street } = r.location;
  const streetLine = `${street.name} ${street.number}`.trim();

  const item: UserListItem = {
    id: r.login.uuid,
    firstName: r.name.first,
    lastName: r.name.last,
    fullName: `${r.name.first} ${r.name.last}`.trim(),
    email: r.email,
    phoneOriginal: r.phone || r.cell,
    picture: r.picture.medium || r.picture.large,
    pictureLarge: r.picture.large || r.picture.medium,
    age: r.dob.age,
    country: r.location.country,
    city: r.location.city,
    streetLine,
  };

  return userListItemSchema.parse(item);
}

export async function fetchUsers(): Promise<UserListItem[]> {
  const res = await fetch(USERS_API_URL);
  if (!res.ok) {
    throw new Error(`No se pudieron cargar los usuarios (${res.status})`);
  }
  const json: unknown = await res.json();
  const parsed = randomUserResponseSchema.parse(json);
  return parsed.results
    .map(mapResult)
    .sort((a, b) =>
      a.lastName.localeCompare(b.lastName, 'es', { sensitivity: 'base' }),
    );
}
