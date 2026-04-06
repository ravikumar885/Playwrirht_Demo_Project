import { test } from '@playwright/test';

test('Sample Test', async ({ page }, testInfo) => {
  const dateTime = new Date().toString();

  testInfo.annotations.push({
    type: 'Execution Time',
    description: dateTime
  });

  await page.goto('htt');
});