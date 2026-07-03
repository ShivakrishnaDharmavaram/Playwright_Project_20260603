import { test, expect } from '@playwright/test';

import dotenv from 'dotenv';

dotenv.config();

test.describe('API Key Authorization Tests', () => {

    test('[API Key - Header] Postman Echo reflects header key', async ({ request }) => {
        const BASE_URL = process.env.ECHO_BASE_URL;
        const apiKey = process.env.API_KEY;
        const HEADER_NAME = process.env.API_KEY_HEADER;

        if (!apiKey) {
            throw new Error('API key is missing. Set API_KEY in environment or pass it explicitly.');
        }

        const headers = {
            Accept: 'application/json',
            [HEADER_NAME]: apiKey,
        };

        const res = await request.get(`${BASE_URL}/get`, { headers });
        expect(res.ok()).toBeTruthy();

        const body = await res.json();
        const echoedKey = body.headers?.[HEADER_NAME];
        expect(echoedKey, `Expected header ${HEADER_NAME} to be echoed`).toBe(apiKey);
        expect(body.url).toContain('/get');
    });

    test('[API Key - Query] Postman Echo reflects query key', async ({ request }) => {
        const BASE_URL = process.env.ECHO_BASE_URL;
        const apiKey = process.env.API_KEY;
        const queryName = process.env.API_KEY_QUERY_NAME ;

        if (!apiKey) {
            throw new Error('API key is missing. Set API_KEY in environment or pass it explicitly.');
        }

        const url = new URL(`${BASE_URL}/get`);
        url.searchParams.set(queryName, apiKey);
        const urlWithKey = url.toString();

        const res = await request.get(urlWithKey);
        expect(res.ok()).toBeTruthy();

        const body = await res.json();
        expect(body.url, 'URL should contain the api key query param').toContain(apiKey);
    });

});
 