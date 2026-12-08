const puppeteer = require('puppeteer-core');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/chromium-browser',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  try {
    const page = await browser.newPage();

    // Desktop screenshots
    console.log('Taking desktop screenshots...');
    await page.setViewport({ width: 1280, height: 1024 });

    // Homepage
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: '/opt/cursor/artifacts/homepage-desktop.png', fullPage: true });
    console.log('✓ Homepage desktop');

    // Study page
    await page.goto('http://localhost:3000/targeting', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: '/opt/cursor/artifacts/targeting-study-desktop.png', fullPage: true });
    console.log('✓ Study page desktop');

    // Quiz page (intro)
    await page.goto('http://localhost:3000/quiz', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: '/opt/cursor/artifacts/quiz-intro-desktop.png', fullPage: true });
    console.log('✓ Quiz intro desktop');

    // Mobile screenshots
    console.log('Taking mobile screenshots...');
    await page.setViewport({ width: 375, height: 667 });

    // Homepage mobile
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: '/opt/cursor/artifacts/homepage-mobile.png', fullPage: true });
    console.log('✓ Homepage mobile');

    // Study page mobile
    await page.goto('http://localhost:3000/targeting', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: '/opt/cursor/artifacts/targeting-study-mobile.png', fullPage: true });
    console.log('✓ Study page mobile');

    // Quiz mobile
    await page.goto('http://localhost:3000/quiz', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: '/opt/cursor/artifacts/quiz-intro-mobile.png', fullPage: true });
    console.log('✓ Quiz intro mobile');

    console.log('\n✓ All screenshots saved to /opt/cursor/artifacts/');
  } finally {
    await browser.close();
  }
})();
