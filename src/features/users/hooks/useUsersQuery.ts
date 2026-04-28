import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from '../api/usersService';

export const USERS_QUERY_KEY = ['users'] as const;

export function useUsersQuery() {
  return useQuery({
    queryKey: USERS_QUERY_KEY,
    queryFn: fetchUsers,
    staleTime: 60_000,
  });
}
