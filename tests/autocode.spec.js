import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.getByRole('checkbox', { name: 'Sunday' }).check();
  await page.getByRole('checkbox', { name: 'Sunday' }).uncheck();
  await page.getByRole('checkbox', { name: 'Tuesday' }).check();
  await page.getByRole('checkbox', { name: 'Tuesday' }).uncheck();
  await page.getByRole('checkbox', { name: 'Wednesday' }).check();
  await page.getByRole('checkbox', { name: 'Wednesday' }).uncheck();
  await page.getByLabel('Country:').selectOption('australia');
  await page.getByLabel('Colors:').selectOption('red');
  await page.getByLabel('Colors:').selectOption('blue');
  await page.getByLabel('Colors:').selectOption(['blue', 'green']);
  await page.getByLabel('Colors:').selectOption(['blue', 'green', 'yellow']);


  await page.waitForTimeout(3000)
});