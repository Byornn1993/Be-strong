import { describe, expect, it } from 'vitest';
import { normalizeSupersets, removeFromSuperset, toggleSupersetWithNext } from '@/features/workout/logic';

const L = (...g: (string | null)[]) => g.map((supersetGroup, i) => ({ id: String(i), supersetGroup }));
const groups = (list: { supersetGroup: string | null }[]) => list.map((e) => e.supersetGroup);

describe('supersets', () => {
  it('koppelt met de volgende', () => {
    expect(groups(toggleSupersetWithNext(L(null, null, null), '0'))).toEqual([expect.any(String), expect.any(String), null]);
  });
  it('laatste van een superset eruit halen: de rest blijft gekoppeld', () => {
    const out = removeFromSuperset(L('a', 'a', 'a', null), '2');
    expect(groups(out)).toEqual(['a', 'a', null, null]);
  });
  it('uit een superset van twee halen: geen superset meer', () => {
    expect(groups(removeFromSuperset(L(null, 'a', 'a', null), '2'))).toEqual([null, null, null, null]);
  });
  it('middelste eruit: twee losse stukken, geen groep van één', () => {
    expect(groups(removeFromSuperset(L('a', 'a', 'a'), '1'))).toEqual([null, null, null]);
    const out = groups(removeFromSuperset(L('a', 'a', 'a', 'a', 'a'), '2'));
    expect(out[0]).toBe('a'); expect(out[1]).toBe('a'); expect(out[2]).toBeNull();
    expect(out[3]).toBeTruthy(); expect(out[3]).toBe(out[4]); expect(out[3]).not.toBe('a');
  });
  it('opschonen laat geldige groepen ongemoeid', () => {
    expect(groups(normalizeSupersets(L('a', 'a', null, 'b', 'b')))).toEqual(['a', 'a', null, 'b', 'b']);
  });
});
