export interface TranslateRequest {
  word: string;
}

export interface JishoJapanese {
  word?: string;
  reading?: string;
}

export interface JishoSense {
  english_definitions: string[];
  parts_of_speech: string[];
}

export interface JishoWord {
  slug: string;
  is_common: boolean;
  japanese: JishoJapanese[];
  senses: JishoSense[];
}

export interface JishoApiResponse {
  meta: {
    status: number;
  };
  data: JishoWord[];
}

export interface CleanResponse {
  word: string;
  reading: string;
  meanings: string[];
}
