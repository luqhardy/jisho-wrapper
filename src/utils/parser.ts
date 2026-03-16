import { JishoWord, CleanResponse } from '../types';

/**
 * Parses the raw Jisho API response data array into a simplified CleanResponse
 */
export const parseJishoResponse = (data: JishoWord[]): CleanResponse | null => {
  if (!data || data.length === 0) {
    return null;
  }

  const firstResult = data[0];
  const primaryJapanese = firstResult.japanese?.[0];
  const primarySense = firstResult.senses?.[0];

  if (!primaryJapanese || !primarySense) {
    return null;
  }

  return {
    word: primaryJapanese.word ?? primaryJapanese.reading ?? firstResult.slug,
    reading: primaryJapanese.reading ?? primaryJapanese.word ?? '',
    meanings: primarySense.english_definitions || [],
  };
};
