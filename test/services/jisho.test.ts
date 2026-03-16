import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchTranslation } from '../../src/services/jisho';

describe('fetchTranslation', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches from Jisho API and parses the response', async () => {
    const mockResponse = {
      meta: { status: 200 },
      data: [
        {
          slug: 'test',
          is_common: true,
          japanese: [{ word: 'テスト', reading: 'てすと' }],
          senses: [{ english_definitions: ['test'], parts_of_speech: ['Noun'] }],
        },
      ],
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await fetchTranslation('test');

    expect(global.fetch).toHaveBeenCalledWith('https://jisho.org/api/v1/search/words?keyword=test');
    expect(result).toEqual({
      word: 'テスト',
      reading: 'てすと',
      meanings: ['test'],
    });
  });

  it('throws an error if fetch fails (e.g. 500)', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    });

    await expect(fetchTranslation('test')).rejects.toThrow('Jisho API failed with status 500');
  });

  it('throws an error if Jisho meta status is not 200', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ meta: { status: 400 }, data: [] }),
    });

    await expect(fetchTranslation('test')).rejects.toThrow(
      'Jisho API returned unexpected meta status: 400',
    );
  });
});
