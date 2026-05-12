const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  
  await page.goto('http://localhost:5174/user/login');
  
  await page.waitForSelector('button');
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const loginBtn = btns.find(b => b.textContent.includes('Login as Company'));
    if (loginBtn) loginBtn.click();
    else btns[0].click();
  });
  
  await new Promise(r => setTimeout(r, 2000));
  
  // Click Post New Load on Dashboard
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const postBtn = btns.find(b => b.textContent.includes('Post New Load'));
    if (postBtn) postBtn.click();
  });
  
  await new Promise(r => setTimeout(r, 2000));

  // Now we are on /user/loads. Click Post New Load again to open panel!
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const postBtn = btns.find(b => b.textContent.includes('Post New Load'));
    if (postBtn) postBtn.click();
  });
  
  await new Promise(r => setTimeout(r, 2000));

  // Are we crashed?
  const html = await page.content();
  console.log('HTML contains MapContainer?', html.includes('leaflet-container'));

  console.log('Test done');
  await browser.close();
})();
