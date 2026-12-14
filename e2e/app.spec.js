const { test, expect } = require('@playwright/test');

test('login and show the user home page', async ({ page }) => {
  const token = `eyJhbGciOiJub25lIn0.${Buffer.from(JSON.stringify({ sub: 'tester' })).toString('base64url')}.signature`;
  const event = { id: 1, userName: 'tester', eventname: 'Dinner', eventType: 'food' };
  let updatedEvent;
  await page.route('http://localhost:8080/api/auth/login', async route => {
    await route.fulfill({ json: { accessToken: token }, headers: { 'Access-Control-Allow-Origin': '*' } });
  });
  await page.route('http://localhost:8080/tag/**', async route => {
    const request = route.request();
    if (request.method() === 'OPTIONS') {
      await route.fulfill({ status: 204, headers: {
        'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,PUT,OPTIONS',
        'Access-Control-Allow-Headers': 'authorization,content-type',
      } });
    } else if (request.method() === 'PUT') {
      updatedEvent = request.postDataJSON();
      await route.fulfill({ json: updatedEvent, headers: { 'Access-Control-Allow-Origin': '*' } });
    } else {
      const events = request.url().endsWith('/events/tester') ? [event] : [];
      await route.fulfill({ json: events, headers: { 'Access-Control-Allow-Origin': '*' } });
    }
  });
  await page.goto('/');
  await expect(page.getByText('Share your plans and get taged along.', { exact: false })).toBeVisible();
  await page.locator('.col_md_login .btn_login').click();
  await page.getByPlaceholder('Email', { exact: true }).fill('tester@example.com');
  await page.locator('.cont_form_login').getByPlaceholder('Password', { exact: true }).fill('password');
  await page.locator('.cont_form_login button[type=submit]').click();
  await expect(page).toHaveURL(/\/home$/);
  await expect(page.getByText('Create new event')).toBeVisible();
  await expect(page.getByText('Welcome to #@ TagAlong tester')).toBeVisible();
  await page.getByRole('button', { name: 'Edit event' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.locator('[formcontrolname=eventname]').fill('Updated dinner');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
  expect(updatedEvent.eventname).toBe('Updated dinner');
});
