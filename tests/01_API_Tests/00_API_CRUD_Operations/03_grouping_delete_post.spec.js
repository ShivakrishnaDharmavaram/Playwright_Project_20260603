import{test,expect} from '@playwright/test';

test.describe('Delete functionality', () => {

test('Delete Post 12', async ({request}) => {
    const url = 'https://jsonplaceholder.typicode.com/posts/12';
    const response = await request.delete(url);
       
    expect(response.status()).toBe(200);
    const responseBody = await response.text();
    console.log(responseBody);

    // Validate that the response body is empty
    expect(responseBody).toBe('{}'); // Validate that the response body is empty (assuming the API returns an empty object on successful deletion)
  
    // //or

    // const jsonData = await response.json(); //Parse the response body as JSON
    // expect(jsonData).toEqual({}); // Validate that the response body is empty (assuming the API returns an empty object on successful deletion)

});

test('Delete Post 101 and Validate', async ({request}) => {
    const url = 'https://jsonplaceholder.typicode.com/posts/101';
    const response = await request.delete(url);

    //validate the status code
    expect(response.status()).toBe(200);

    //validate the response body is empty0
    const jsonData = await response.json();
    console.log(jsonData);
    expect(Object.keys(jsonData).length).toBe(0); // Validate that the response body is empty (assuming the API returns an empty object on successful deletion)
});

});

// To run this test, use the command: npx playwright test tests/01_API_Tests/03_grouping_delete_post.spec.js