import {test, expect} from 'playwright/test';

test('Partially modify a post 12 and Validate', async ({request}) => {
    const url = 'https://jsonplaceholder.typicode.com/posts/12';
    // Prepare the data/ payload to partially update the post
    const updatedPayload = {
        title: 'Partially Modified Post Title'
    };
    // define headers
    const headers = {
        'Content-type': 'application/json; charset=UTF-8'
    };

    // send patch request to partially update the post
    const response = await request.patch(url, {
        headers: headers,
        data: updatedPayload
    });
    const jsonData = await response.json();
    console.log(jsonData);
    expect(response.status()).toBe(200); // Validate that the response status is 200

    // Validate that the response data has the updated title and other fields remain unchanged
    expect(jsonData.id).toBe(12);
    expect(jsonData.title).toBe(updatedPayload.title);
    expect(jsonData.body).toBeTruthy(); // Validate that the body is not empty or null
    expect(jsonData.userId).toBe(2);
});