import { describe, it, expect, vi, beforeEach } from 'vitest';
import { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from 'aws-lambda';
import { main } from '../../src/handlers/translate';
import * as jishoService from '../../src/services/jisho';

vi.mock('../../src/services/jisho');

describe('Translate Handler', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('returns 400 if word is missing from body', async () => {
    const event = { body: JSON.stringify({}) } as APIGatewayProxyEventV2;
    const response = (await main(event)) as Exclude<APIGatewayProxyResultV2, string>;

    expect(response.statusCode).toBe(400);
    expect(JSON.parse(response.body as string)).toEqual({
      error: 'Missing or invalid "word" parameter in request body',
    });
  });

  it('returns 404 if no results are found', async () => {
    vi.mocked(jishoService.fetchTranslation).mockResolvedValue(null);

    const event = { body: JSON.stringify({ word: 'unknownword' }) } as APIGatewayProxyEventV2;
    const response = (await main(event)) as Exclude<APIGatewayProxyResultV2, string>;

    expect(response.statusCode).toBe(404);
    expect(JSON.parse(response.body as string)).toEqual({
      error: 'No results found for "unknownword"',
    });
  });

  it('returns 200 with clean response on success', async () => {
    const mockCleanResponse = {
      word: '食べる',
      reading: 'たべる',
      meanings: ['to eat'],
    };
    vi.mocked(jishoService.fetchTranslation).mockResolvedValue(mockCleanResponse);

    const event = { body: JSON.stringify({ word: 'taberu' }) } as APIGatewayProxyEventV2;
    const response = (await main(event)) as Exclude<APIGatewayProxyResultV2, string>;

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.body as string)).toEqual(mockCleanResponse);
  });

  it('returns 500 if service throws an error', async () => {
    vi.mocked(jishoService.fetchTranslation).mockRejectedValue(new Error('Network Error'));

    const event = { body: JSON.stringify({ word: 'taberu' }) } as APIGatewayProxyEventV2;
    const response = (await main(event)) as Exclude<APIGatewayProxyResultV2, string>;

    expect(response.statusCode).toBe(500);
    expect(JSON.parse(response.body as string)).toEqual({
      error: 'Internal Server Error fetching translation from Jisho',
    });
  });
});
