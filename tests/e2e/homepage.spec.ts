import { expect, test } from '@playwright/test';

const viewports = [
  { width: 320, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 1000 },
];

test('homepage sections fit the required responsive widths', async ({ page }) => {
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto('/');

    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('#workflow')).toBeVisible();
    await expect(page.locator('#expertise')).toBeVisible();
    await expect(page.locator('#projects')).toBeVisible();
    await expect(page.locator('#experience')).toBeVisible();
    await expect(page.locator('#education')).toBeVisible();
    await expect(page.locator('#about')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      overflowElements: Array.from(document.body.querySelectorAll<HTMLElement>('*'))
        .map((element) => ({
          tag: element.tagName.toLowerCase(),
          className: typeof element.className === 'string' ? element.className : '',
          text: (element.innerText ?? element.textContent ?? '').slice(0, 60),
          right: Math.round(element.getBoundingClientRect().right),
        }))
        .filter((element) => element.right > document.documentElement.clientWidth)
        .slice(0, 5),
    }));
    expect(
      dimensions.scrollWidth,
      `horizontal overflow at ${viewport.width}px: ${JSON.stringify(dimensions.overflowElements)}`,
    ).toBeLessThanOrEqual(dimensions.clientWidth);
    await expect(page.getByRole('link', { name: 'Explore selected work' })).toHaveAttribute(
      'href',
      '#projects',
    );
  }
});

test('mobile navigation opens, supports Escape, and follows anchors', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const menuButton = page.locator('[data-menu-toggle]');
  const mobileNavigation = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await expect(mobileNavigation).toBeHidden();

  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  await expect(mobileNavigation).toBeVisible();
  await expect(mobileNavigation.getByRole('link').first()).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(mobileNavigation).toBeHidden();
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused();

  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await mobileNavigation.getByRole('link', { name: 'Projects' }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(mobileNavigation).toBeHidden();
});

test('desktop navigation is available without the mobile menu control', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');

  await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'AI & Engineering' })).toBeVisible();
  await expect(page.getByRole('button', { name: /navigation menu/i })).toBeHidden();
});

test('English metadata and self-hosted display fonts are present', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/David Lopez Gamez — Full-stack developer/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    /developer portfolio/i,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Web With Dave/);

  const fontResponse = await page.request.get(
    new URL('/fonts/space-grotesk-latin-variable.woff2', page.url()).toString(),
  );
  expect(fontResponse.ok()).toBeTruthy();
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.fonts.check('600 20px "Space Grotesk"'))).toBeTruthy();
});

test('theme follows the system until a visitor saves an explicit choice', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' });
  const page = await context.newPage();
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme-preference', 'system');
  const initialBackground = await page.locator('body').evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(initialBackground).toBe('rgb(9, 14, 26)');

  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme-preference', 'dark');
  await expect(page).toHaveURL('/');
  await expect(page.locator('html')).toHaveJSProperty('lang', 'en');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('theme'))).toBe('dark');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await context.close();
});

test('keyboard focus and reduced-motion preference remain supported', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();

  await page.emulateMedia({ reducedMotion: 'reduce' });
  const transitionDuration = await page
    .getByRole('link', { name: 'Explore selected work' })
    .evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(Number.parseFloat(transitionDuration)).toBeLessThanOrEqual(0.00001);
});

test('project status is explicit and unverified contact routes stay withheld', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('article').filter({ hasText: 'Versalo' })).toContainText('Completed');
  await expect(page.getByRole('article').filter({ hasText: 'WP Agency Blocks' })).toContainText(
    'In Development',
  );
  await expect(page.getByRole('article').filter({ hasText: 'Daily Stars' })).toContainText(
    'In Development',
  );

  const contact = page.locator('#contact');
  await expect(contact).toContainText('A public email address or profile has not yet been verified');
  await expect(contact.locator('a, button, form')).toHaveCount(0);
});
