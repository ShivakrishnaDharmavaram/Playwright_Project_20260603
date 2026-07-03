import {test,expect} from '@playwright/test';

test.describe('Query Parameter ID Tests', () => {

    test('Fetch a single post with ID 12 and Validate', async ({request}) => {
        const url = 'https://jsonplaceholder.typicode.com/posts?id=12&id=15'; // Multiple IDs in query parameter
        const response = await request.get(url);

        expect(response.status()).toBe(200);
        const jsonData = await response.json();
        console.log(jsonData);

        //Validate the json data

        // expect(jsonData.id)tests/01_API_Tests/04_query_param_id.spec.js.toBe(12);
        // expect(jsonData.title).toBe('in quibusdam tempore odit est dolorem');
        // expect(jsonData.userId).toBe(2); // will give an error because the response is an array of objects, not a single object

        expect(jsonData[0].id).toBe(12);
        expect(jsonData[0].title).toBe('in quibusdam tempore odit est dolorem');
        expect(jsonData[0].userId).toBe(2);
    });
    
    test('Fetch a single post with ID 12 and Validate in another way', async ({request}) => {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    const params = { id: 12 ,  id: 15 }; // Define query parameters
    
    const response = await request.get(url, { params }); // Pass query parameters in the request

    expect(response.status()).toBe(200);
    const jsonData = await response.json();
    console.log(jsonData);

    // //Validate the json data
    // for (const post of jsonData) {
    //     expect(post.id).toBeOneOf([12, 15]);
    // }
    
    // expect(jsonData[0].id).toBe(12);
    // expect(jsonData[0].title).toBe('in quibusdam tempore odit est dolorem');
    // expect(jsonData[0].userId).toBe(2);
    });

});