import type { RandomUserResponse, UserListItem } from '../types/user';

const USERS_URL = 'https://randomuser.me/api/?results=30&seed=sipy';

function mapResult(r: RandomUserResponse['results'][number]): UserListItem {
  const { street } = r.location;
  const streetLine = `${street.name} ${street.number}`.trim();

  return {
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
}

export async function fetchUsers(): Promise<UserListItem[]> {
  const res = await fetch(USERS_URL);
  if (!res.ok) {
    throw new Error(`No se pudieron cargar los usuarios (${res.status})`);
  }
  const json = (await res.json()) as RandomUserResponse;
  if (!json.results?.length) {
    throw new Error('La API no devolvió usuarios');
  }
  return json.results.map(mapResult).sort((a, b) =>
    a.lastName.localeCompare(b.lastName, 'es', { sensitivity: 'base' }),
  );
}
