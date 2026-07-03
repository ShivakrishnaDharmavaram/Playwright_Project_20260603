import{test, expect} from 'playwright/test';

/**
 * Challenges: 		Path Param Status   Path Param remarks              Query Param status 	Query Param remarks
Fetch posts for
Id 5, id 15         multiple are not possible, individually we can.     200 for both the ids when we pass the ids in url as query parameters. But when we pass multiple ids using query parameters as params {}, we are getting only last one id in response when we are passing multiple ids.
Id 95, userId 10    Same
Id 101              404 for non existing post when we pass id 101 as path parameter.    200 status code for non existing post when we pass id 101 as query parameter and return empty array in response.
userId12            /userId/12- returned {} with 404 status.    200 for userId 12 when we pass userId as query parameter and return empty array in response as there is no user with userId 12.
ID 1                same as above.    200 for id 1 when we pass id as query parameter.
Invalid_key 5       {} with 404 status when we pass Invalid_key as path parameter.    200 status code for invalid key when we pass Invalid_key as query parameter and return complete list of posts which is a bug.
 */
test.describe('Path Parameter and Query Parameter Challenges', () => {
    test('Fetch posts with id 5 and Validate using path parameters', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts/5'; // Path parameters for multiple IDs
        const response = await request.get(url);
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);
    });

    test('Fetch posts with id 15 and Validate using path parameters', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts/15'; // Path parameters for multiple IDs
        const response = await request.get(url);
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);
    });

    test('Fetch post with id 95 and Validate using path parameters', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts/95'; // Path parameters for id
        const response = await request.get(url);
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);
    });

    
    test('Fetch post with id 101 and Validate using path parameters', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts/101'; // Path parameters for id
        const response = await request.get(url);
        expect(response.status()).toBe(404); // Validate that the response status is 404 for non-existing post
        const jsonData = await response.json();
        console.log(jsonData);
    });

    test('Fetch posts with userId 12 and Validate using path parameters', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts/userId/12'; // Path parameters for userId
        const response = await request.get(url);
        expect(response.status()).toBe(404); // Validate that the response status is 404 for non-existing endpoint when using userId as path parameter
        const jsonData = await response.json();
        console.log(jsonData);
    });

    test('Fetch post with id 1 and Validate using path parameters', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts/1';
        const response = await request.get(url);
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);
    });

    test('Fetch posts with Invalid_key 5 and Validate using path parameters', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts/Invalid_key/5'; // Path parameters with invalid key
        const response = await request.get(url);
        expect(response.status()).toBe(404); // Validate that the response status is 404 for non-existing endpoint when using invalid key as path parameter
        const jsonData = await response.json();
        console.log(jsonData);
    });

    test('Fetch posts with Id 5 and id 15 and Validate using query parameters where we are getting only last one', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts'; // Query parameters for multiple IDs
        const params = { id: 5, id: 15 };
       
        const response = await request.get(url, { params });
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);

        // expect(jsonData[0].id).toBe(5); // Validate that the first post has id 5
        // expect(jsonData[1].id).toBe(15); // Validate that the second post has id 15
    });

        test('Fetch posts with Id 5 and id 15 and Validate using query parameters in another way', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts?id=5&id=15'; // Query parameters for multiple IDs
        const response = await request.get(url);
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);

        expect(jsonData[0].id).toBe(5); // Validate that the first post has id 5
        expect(jsonData[1].id).toBe(15); // Validate that the second post has id 15
});


    test('Fetch posts with id 95 and userId 10 and Validate using query parameters', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts?id=95&userId=10'; // Query parameters for ID and userId
        const response = await request.get(url);
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);
    });

    test('Fetch posts with id 95 and userId 10 and Validate using query parameters in another way', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts';
        const params = { id: 95, userId: 10 };// Query parameters for ID and userId
        const response = await request.get(url, { params });
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);
    }); 
    

    test('Fetch post with id 95 and userId 10 and Validate using query parameter', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts?id=101'; // Query parameter for non-existing post
        const response = await request.get(url);
        expect(response.status()).toBe(200); // Validate that the response status is 200 for non-existing post when using query parameter
        const jsonData = await response.json();
        console.log(jsonData);
    });

    test('Fetch posts with userId 12 and Validate using query parameters', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts?userId=12'; // Query parameter for userId
        const response = await request.get(url);
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);
    });

    test('Fetch posts with id 1 and Validate using query parameters', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts?ID=1'; // Query parameter for id
        const response = await request.get(url);
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);
    });

    test('Fetch posts with Invalid_key 5 and Validate using query parameters', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts?Invalid_key=5'; // Query parameter with invalid key
        const response = await request.get(url);
        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);
    });

});
