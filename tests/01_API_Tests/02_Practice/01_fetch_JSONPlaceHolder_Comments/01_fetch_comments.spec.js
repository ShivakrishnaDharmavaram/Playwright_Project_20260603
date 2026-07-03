import {test, expect} from '@playwright/test';

test.describe('Fetch Comments Tests', () => {

    test('Fetch comments and print it', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/comments';
        const response = await request.get(url);
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);
    });

    test('Fetch comments and validate the response', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/comments';
        const response = await request.get(url);
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        expect(jsonData.length).toBe(500);
    });
    test('Fetch comment with id 5 and validate the response', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/comments?id=5';
        const response = await request.get(url);
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);
        expect(jsonData[0].id).toBe(5);
    });
});