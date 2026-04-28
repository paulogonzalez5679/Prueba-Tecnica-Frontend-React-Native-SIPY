import {
  longestValidPrefixLength,
  nextSelectedIdsAfterToggle,
  selectionRowMeta,
} from './selection';
import type { UserListItem } from '../types/user.types';

const U = (id: string, last: string): UserListItem => ({
  id,
  firstName: 'X',
  lastName: last,
  fullName: `X ${last}`,
  email: 'x@y.com',
  phoneOriginal: '1',
  picture: 'https://a.com/m.jpg',
  pictureLarge: 'https://a.com/l.jpg',
  age: 30,
  country: 'EC',
  city: 'Q',
  streetLine: 'St 1',
});

describe('longestValidPrefixLength', () => {
  const ordered = [U('a', 'A'), U('b', 'B'), U('c', 'C')];

  it('returns 0 when prefix breaks', () => {
    expect(longestValidPrefixLength(ordered, ['b', 'c'])).toBe(0);
  });

  it('returns full length when ids match prefix', () => {
    expect(longestValidPrefixLength(ordered, ['a', 'b'])).toBe(2);
  });
});

describe('nextSelectedIdsAfterToggle', () => {
  const ordered = [U('1', 'A'), U('2', 'B'), U('3', 'C')];

  it('selects first user from empty', () => {
    expect(nextSelectedIdsAfterToggle(ordered, [], '1')).toEqual(['1']);
  });

  it('does not skip order', () => {
    expect(nextSelectedIdsAfterToggle(ordered, [], '3')).toEqual([]);
  });

  it('extends prefix in order', () => {
    expect(nextSelectedIdsAfterToggle(ordered, ['1'], '2')).toEqual(['1', '2']);
  });

  it('removes last selected', () => {
    expect(nextSelectedIdsAfterToggle(ordered, ['1', '2'], '2')).toEqual(['1']);
  });
});

describe('selectionRowMeta', () => {
  const ordered = [U('1', 'A'), U('2', 'B')];

  it('marks first row togglable when none selected', () => {
    const m = selectionRowMeta(ordered, [], 0);
    expect(m.checked).toBe(false);
    expect(m.canToggle).toBe(true);
  });
});
