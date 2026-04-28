import type { UserListItem } from '../types/user.types';

/** Longitud del prefijo de `orderedUsers` que coincide con el inicio de `selectedIds`. */
export function longestValidPrefixLength(
  orderedUsers: UserListItem[],
  selectedIds: string[],
): number {
  let k = 0;
  const n = Math.min(orderedUsers.length, selectedIds.length);
  while (k < n && orderedUsers[k].id === selectedIds[k]) {
    k++;
  }
  if (k === selectedIds.length) {
    return k;
  }
  return 0;
}

/** Siguiente lista de ids tras un toogle válido en el borde del prefijo. */
export function nextSelectedIdsAfterToggle(
  orderedUsers: UserListItem[],
  prev: string[],
  userId: string,
): string[] {
  const k = longestValidPrefixLength(orderedUsers, prev);
  const normalized =
    k === prev.length ? [...prev] : orderedUsers.slice(0, k).map((u) => u.id);

  const i = orderedUsers.findIndex((u) => u.id === userId);
  if (i < 0) {
    return normalized;
  }

  if (normalized.length > 0 && i === normalized.length - 1) {
    return orderedUsers.slice(0, normalized.length - 1).map((u) => u.id);
  }
  if (i === normalized.length) {
    return orderedUsers.slice(0, normalized.length + 1).map((u) => u.id);
  }
  return normalized;
}

export function selectionRowMeta(
  orderedUsers: UserListItem[],
  selectedIds: string[],
  index: number,
) {
  const k = longestValidPrefixLength(orderedUsers, selectedIds);
  const checked = index < k;
  const canToggle = k > 0 && index === k - 1 ? true : index === k;
  return { checked, canToggle, prefixLength: k };
}
