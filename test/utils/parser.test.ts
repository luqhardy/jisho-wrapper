import { describe, it, expect } from 'vitest';
import { parseJishoResponse } from '../../src/utils/parser';
import { JishoWord } from '../../src/types';

describe('parseJishoResponse', () => {
  it('returns null if data is empty', () => {
    expect(parseJishoResponse([])).toBeNull();
  });

  it('correctly maps a standard JishoWord to a CleanResponse', () => {
    const mockData: JishoWord[] = [
      {
        slug: 'taberu',
        is_common: true,
        japanese: [{ word: '食べる', reading: 'たべる' }],
        senses: [{ english_definitions: ['to eat'], parts_of_speech: ['Ichidan verb'] }],
      },
    ];

    const result = parseJishoResponse(mockData);

    expect(result).toEqual({
      word: '食べる',
      reading: 'たべる',
      meanings: ['to eat'],
    });
  });

  it('uses slug when word is missing', () => {
    const mockData: JishoWord[] = [
      {
        slug: 'missing',
        is_common: true,
        japanese: [{ reading: 'みっしんぐ' }],
        senses: [{ english_definitions: ['missing thing'], parts_of_speech: [] }],
      },
    ];

    const result = parseJishoResponse(mockData);

    expect(result).toEqual({
      word: 'みっしんぐ',
      reading: 'みっしんぐ',
      meanings: ['missing thing'],
    });
  });
});
