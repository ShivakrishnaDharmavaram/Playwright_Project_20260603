import{test, expect} from 'playwright/test';

test('Create a new post', async ({request}) => {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    const postData = {
        title: 'foo',
        body: 'bar',
        userId: 1
    };
    const response = await request.post(url, { data: postData });
    expect(response.status()).toBe(201);
    const jsonData = await response.json();
    console.log(jsonData);
});
