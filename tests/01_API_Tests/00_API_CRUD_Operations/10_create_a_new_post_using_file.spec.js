import{test,expect} from '@playwright/test';
import * as fs from 'fs';


test('Create a new post using file', async ({request}) => {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    
    //Get JSON data from file
    const filepath = 'files/newPostData.json';
    const fileData = fs.readFileSync(filepath, 'utf8');
    const postData = JSON.parse(fileData); // Parse the file data to JSON format

    //Define header seperately
    const headers = {
        'Content-type': 'application/json; charset=UTF-8'
    };


    //Define headers seperately and pass it in request along with data

    const response = await request.post(url, { headers: headers, data: postData });
    expect(response.status()).toBe(201);
    const jsonData = await response.json();
    console.log(jsonData);

    //validate response fields
    expect(jsonData.title).toBe(postData.title);
    expect(jsonData.body).toBe(postData.body);
    expect(jsonData.userId).toBe(postData.userId);
});
