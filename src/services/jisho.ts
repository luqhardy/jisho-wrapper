import { CleanResponse, JishoApiResponse } from '../types';
import { parseJishoResponse } from '../utils/parser';

export const fetchTranslation = async (word: string): Promise<CleanResponse | null> => {
  const url = `https://jisho.org/api/v1/search/words?keyword=${encodeURIComponent(word)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Jisho API failed with status ${response.status}`);
  }

  const data = (await response.json()) as JishoApiResponse;

  if (data.meta.status !== 200) {
    throw new Error(`Jisho API returned unexpected meta status: ${data.meta.status}`);
  }

  return parseJishoResponse(data.data);
};
