import {test, expect} from '@playwright/test';

test('Modify a post 12 and Validate', async ({request}) => {
    const url = 'https://jsonplaceholder.typicode.com/posts/12';
 
    // Prepare the data/ payload to update the post
    const updatedPayload = {
        id: 12,
        title: 'Modified Post Title',
        body: 'This is the modified post body.',
        userId: 1
    };
 
 
    // define headers
    const headers = {
        'Content-type': 'application/json; charset=UTF-8'
    };
 
 
    // send put request to update the post
    const response = await request.put(url, {
        headers: headers,
        data: updatedPayload
    });
    const jsonData = await response.json();
    console.log(jsonData);
 
    expect(response.status()).toBe(200); // Validate that the response status is 200

    // Validate that the response data matches the updated payload
    expect(jsonData.id).toBe(updatedPayload.id);
    expect(jsonData.title).toBe(updatedPayload.title);
    expect(jsonData.body).toBe(updatedPayload.body);
    expect(jsonData.userId).toBe(updatedPayload.userId);
 
});