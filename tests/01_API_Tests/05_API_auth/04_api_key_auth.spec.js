import { test, expect } from '@playwright/test';
import { apiKeyHeader, apiKeyQuery } from '../../../utils/apiKey_2.js';
 
 
test.describe('API Key Authorization Tests', () => {
 
    test('[API Key - Header] Postman Echo reflects header key', async ({ request }) => {
        const BASE_URL = process.env.ECHO_BASE_URL;
        const HEADER_NAME = process.env.API_KEY_HEADER || 'x-api-key';
        // 1) Build headers containing the API key (env or explicit)
        const headers = apiKeyHeader({ extra: { Accept: 'application/json' } });
 
        // 2) Send request
        const res = await request.get(`${BASE_URL}/get`, { headers });
 
        // 3) Validate success
        expect(res.ok()).toBeTruthy();
        const body = await res.json();
 
        // Postman Echo echoes incoming headers
        const echoedKey = body.headers?.[HEADER_NAME];
        expect(echoedKey, `Expected header ${HEADER_NAME} to be echoed`).toBe(process.env.API_KEY);
        expect(body.url).toContain('/get');
  });
 
  test('[API Key - Query] Postman Echo reflects query key', async ({ request }) => {
    const BASE_URL = process.env.ECHO_BASE_URL;
    const urlWithKey = apiKeyQuery(`${BASE_URL}/get`);
    // const urlWithKey = apiKeyQuery(`${BASE_URL}/get?apikey=demo-api-key-123`);
 
    const res = await request.get(urlWithKey);
    expect(res.ok()).toBeTruthy();
 
    const body = await res.json();
    // The full URL with query is echoed back
    expect(body.url, 'URL should contain the api key query param').toContain(process.env.API_KEY);
  });
 
 
});
 