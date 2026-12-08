const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const errors = [];

  try {
    const context = await browser.newContext();
    const page = await context.newPage();

    // Collect console errors
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(`Console error on ${page.url()}: ${msg.text()}`);
      }
    });

    page.on('pageerror', error => {
      errors.push(`Page error on ${page.url()}: ${error.message}`);
    });

    // Test homepage desktop
    console.log('Testing homepage desktop...');
    await page.setViewportSize({ width: 1280, height: 1024 });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    console.log('✓ Homepage desktop loaded');

    // Test targeting page desktop
    console.log('Testing targeting page desktop...');
    await page.goto('http://localhost:3000/targeting', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    console.log('✓ Targeting page desktop loaded');

    // Test quiz page desktop
    console.log('Testing quiz intro desktop...');
    await page.goto('http://localhost:3000/quiz', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    console.log('✓ Quiz intro desktop loaded');

    // Click through quiz
    console.log('Testing quiz flow...');
    const startButton = await page.locator('text=Start').first();
    if (await startButton.isVisible()) {
      await startButton.click();
      await page.waitForTimeout(1000);
      console.log('✓ Quiz started');

      // Answer first question (Footbridge)
      const firstAnswer = await page.locator('button').filter({ hasText: 'Push him' }).first();
      if (await firstAnswer.isVisible()) {
        await firstAnswer.click();
        await page.waitForTimeout(1000);
        console.log('✓ First question answered');

        // Check if targeting question appears
        const targetingText = await page.locator('text=Military targeting').first();
        if (await targetingText.isVisible()) {
          console.log('✓ Targeting question visible');
          
          // Check for the link to full scenario
          const scenarioLink = await page.locator('a:has-text("Read the exact text")').first();
          if (await scenarioLink.isVisible()) {
            console.log('✓ Link to full scenario visible');
          } else {
            errors.push('Link to full scenario not found in quiz');
          }

          // Answer targeting question
          const targetingAnswer = await page.locator('button').filter({ hasText: 'Authorize strike' }).first();
          if (await targetingAnswer.isVisible()) {
            await targetingAnswer.click();
            await page.waitForTimeout(1000);
            console.log('✓ Targeting question answered');
          }
        } else {
          errors.push('Targeting question not visible in quiz');
        }
      }
    }

    // Test mobile homepage
    console.log('Testing homepage mobile...');
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    console.log('✓ Homepage mobile loaded');

    // Test mobile targeting
    console.log('Testing targeting page mobile...');
    await page.goto('http://localhost:3000/targeting', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    console.log('✓ Targeting page mobile loaded');

    // Test mobile quiz
    console.log('Testing quiz intro mobile...');
    await page.goto('http://localhost:3000/quiz', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    console.log('✓ Quiz intro mobile loaded');

    if (errors.length > 0) {
      console.error('\n❌ Errors found:');
      errors.forEach(err => console.error('  -', err));
      process.exit(1);
    } else {
      console.log('\n✅ All pages loaded successfully with no errors');
    }
  } finally {
    await browser.close();
  }
})();
