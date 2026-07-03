//1. Fetch Posts for particular userId (e.g. 3) and Validate Array Count & First ID

import {test, expect} from '@playwright/test';

test.describe('Fetch Posts with userId 3 Tests', () => {

    test('Fetch posts with userId 3 and Validate', async ({request}) => {

        const url = 'https://jsonplaceholder.typicode.com/posts';
        const params = { userId: 3 }; // Define query parameters
        
        const response = await request.get(url, { params }); // Pass query parameters in the request
        const jsonData = await response.json();
        console.log(jsonData);

        // Validate the response
        expect(response.status()).toBe(200);
        expect(jsonData.length).toBe(10); // Validate array count
        expect(jsonData[0].id).toBe(21); // Validate first ID
        expect(jsonData[0].userId).toBe(3); // Validate userId of the first post
        expect(jsonData[9].id).toBe(30); // Validate last ID
        expect(jsonData[6].id).toBe(27); // Validate userId of the last post

    });


});