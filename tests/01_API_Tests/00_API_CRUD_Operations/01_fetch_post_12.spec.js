import{test,expect} from '@playwright/test';

test('Fetch Post 12', async ({request}) => {
    const url = 'https://jsonplaceholder.typicode.com/posts/12';
    const response = await request.get(url);
   
    expect(response.status()).toBe(200);

    // We are parsing(PARSE) the data to JSON format and storing it in responseBody variable to validate the response body and log it in console.
    const responseBody = await response.json();

    // expect(responseBody.title).toBe('foo');
    // expect(responseBody.body).toBe('bar');
    expect(responseBody.userId).toBe(2);
    expect(responseBody.id).toBe(12);
    console.log(responseBody);

    //Validate the headers
    const contentType = response.headers()['content-type'];
    console.log('Content-Type:', contentType); //Log the Content-Type header value for debugging purposes
    expect(contentType).toContain('application/json'); // Validate that the Content-Type header contains 'application/json'
})

test('Fetch a single post 12 and Validate', async ({request}) => {
    const url = 'https://jsonplaceholder.typicode.com/posts/12';
    const response = await request.get(url);
    expect(response.status()).toBe(200);

    const jsonData = await response.json();
    console.log(jsonData);

    //Validate the response data
    expect(jsonData.userId).toBe(2);
    expect(jsonData.id).toBe(12);
    expect(jsonData.title).toBe('in quibusdam tempore odit est dolorem');
    expect(jsonData.body).toBeTruthy(); // Validate that the body is not empty or null

    expect(response.headers()['content-type']).toContain('application/json'); // Validate that the Content-Type header contains 'application/json'
});

test('Fetch a single post 101 and Validate', async ({request}) => {
    const url = 'https://jsonplaceholder.typicode.com/posts/101';
    const response = await request.get(url);

    expect(response.status()).toBe(404);
    const responseBody = await response.json();
    console.log(responseBody);
});

// To run this test, use the command: npx playwright test tests/01_API_Tests/01_fetch_post_12.spec.js