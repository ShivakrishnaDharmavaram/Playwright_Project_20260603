const { test, expect } = require('@playwright/test');
const ExcelJS = require('exceljs');
const path = require('path');   
//read excel file using exceljs package, install using npm install exceljs

/**
 * Utility function to read Excel data
 */
async function readExcelData() {
  const workbook = new ExcelJS.Workbook();
  const filePath = 'files/postsData.xlsx';
//   const filePath = path.join(__dirname, '..', '..', 'files', 'postsData.xlsx');

  await workbook.xlsx.readFile(filePath);

  const worksheet = workbook.getWorksheet(1);
  const postsData = [];

  worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
    if (rowNumber === 1) return; // skip header

    postsData.push({
      userId: row.getCell(1).value,
      title: row.getCell(2).value,
      body: row.getCell(3).value,
    });
  });

  return postsData;
}

test('Create posts using data from Excel', async ({ request }) => {
  const postsData = await readExcelData();

  for (const post of postsData) {
    const response = await request.post(
      'https://jsonplaceholder.typicode.com/posts',
      {
        data: post,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    expect(response.status()).toBe(201); // Created

    const responseBody = await response.json();
    console.log('Response:', responseBody);

    // Basic validation
    expect(responseBody.title).toBe(post.title);
    expect(responseBody.body).toBe(post.body);
    expect(responseBody.userId).toBe(post.userId);
  }
});


//Explanation of the code: 
// This test reads data from an Excel file and creates posts using the API. It validates that each post is created successfully and that the response matches the input data.
//line by line explanation:
//1) We import the necessary modules: test and expect from Playwright, ExcelJS for reading Excel files, and path for handling file paths.
//2) We define an asynchronous function readExcelData that reads data from an Excel file and returns it as an array of objects.
//3) Inside the function, we create a new workbook and read the Excel file located at 'files/postsData.xlsx'.
//4) We access the first worksheet and initialize an empty array postsData to store the extracted data.
//5) We iterate through each row of the worksheet, skipping the header row, and push an object containing userId, title, and body into the postsData array.
//6) In the test, we call readExcelData to get the data from the Excel file.
//7) We loop through each post in postsData and send a POST request to create a new post using the API.
//8) We validate that the response status is 201 (Created) and that the response body matches the input data for title, body, and userId.
//Note: Ensure that the Excel file 'postsData.xlsx' is properly formatted with columns for userId, title, and body, and that it is located in the correct path as specified in the code.




//Create Readers utility and import in test file. Reuse it. 