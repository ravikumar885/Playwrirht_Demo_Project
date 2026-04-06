import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.getByLabel('Country:').selectOption('germany');
  await page.getByLabel('Country:').selectOption('australia');
  await page.getByLabel('Country:').selectOption('india');
  await page.getByLabel('Country:').selectOption('usa');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Simple Alert' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Confirmation Alert' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Prompt Alert' }).click();
  await page.getByLabel('Colors:').selectOption('red');
  await page.getByLabel('Colors:').selectOption('blue');
  await page.getByLabel('Colors:').selectOption(['blue', 'green']);
  await page.getByLabel('Colors:').selectOption(['blue', 'green', 'yellow']);
});