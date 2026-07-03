import{test, expect} from '@playwright/test';

test.only('verify the right click action', async({page})=>{
 
    const url="https://the-internet.herokuapp.com/context_menu";
    await  page.goto(url);
 
    const box=page.locator("#hot-spot");
 
    page.on('dialog', async dialobbox=>{
 
        console.log("dialobbox type=", dialobbox.type());
 
        await dialobbox.accept();
    })
 
    await box.click({button: 'right'});
 
   
 
})