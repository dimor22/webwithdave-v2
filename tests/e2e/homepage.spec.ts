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

  const theme = page.getByRole('button', { name: 'Theme: dark mode', exact: true });
  await expect(theme).toHaveAttribute('aria-pressed', 'false');
  await theme.press('Space');
  await expect(theme).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme-preference', 'dark');
  await expect(page).toHaveURL('/');
  await expect(page.locator('html')).toHaveJSProperty('lang', 'en');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('theme'))).toBe('dark');

  await page.reload();
  await expect(theme).toHaveAttribute('aria-pressed', 'true');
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

test('project cards show completion, technologies and Versalo links', async ({ page }) => {
  await page.goto('/');

  const portfolio = page.getByRole('article').filter({ hasText: 'Web With Dave 2.0' });
  const versalo = page.getByRole('article').filter({ hasText: 'Versalo' });
  for (const card of [portfolio, versalo]) {
    await expect(card).toContainText('Completed');
    await expect(card.locator('p')).toBeVisible();
    await expect(card).toContainText('Astro');
    await expect(card).toContainText('TypeScript');
  }
  await expect(portfolio).toContainText('Tailwind CSS');
  await expect(versalo).toContainText('Native CSS');
  await expect(versalo.getByRole('link', { name: 'Live demo for Versalo' })).toHaveAttribute(
    'href', 'https://dimor22.github.io/versalo-landing-page/',
  );
  await expect(versalo.getByRole('link', { name: 'GitHub repository for Versalo' })).toHaveAttribute(
    'href', 'https://github.com/dimor22/versalo-landing-page',
  );
  await expect(page.getByRole('article').filter({ hasText: 'WP Agency Blocks' })).toContainText(
    'In Development',
  );
  await expect(page.getByRole('article').filter({ hasText: 'Daily Stars' })).toContainText(
    'In Development',
  );
});

test('the hero leads to email and LinkedIn contact options', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.getByRole('link', { name: 'Let’s connect' }).click();
    await expect(page).toHaveURL(/#contact$/);
    const contact = page.locator('#contact');
    const email = 'dimor22@gmail.com';
    await expect(contact.getByRole('link')).toHaveCount(3);
    const linkedIn = contact.getByRole('link', { name: 'LinkedIn', exact: true });
    await expect(linkedIn).toHaveAttribute('href', 'https://www.linkedin.com/in/dlopezwd/');
    await expect(linkedIn).toBeInViewport();
    await linkedIn.hover();
    await expect(linkedIn.locator('svg')).toHaveCSS('transform', 'none');
    for (const name of ['Let’s talk', email]) {
      const link = contact.getByRole('link', { name, exact: true });
      await expect(link).toBeInViewport();
      await expect(link).toHaveAttribute('href', `mailto:${email}`);
    }
    await expect(contact.locator('form')).toHaveCount(0);
  }
});

test('LinkedIn logo responds to keyboard focus when motion is enabled', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference', colorScheme: 'dark' });
  await page.goto('/');
  await page.getByRole('link', { name: 'dimor22@gmail.com' }).focus();
  await page.keyboard.press('Tab');
  const linkedIn = page.getByRole('link', { name: 'LinkedIn', exact: true });
  await expect(linkedIn).toBeFocused();
  await expect(linkedIn.locator('svg')).not.toHaveCSS('transform', 'none');
});

test('work history and education distinguish current, expected and completed entries', async ({ page }) => {
  await page.goto('/');
  const jobs = page.locator('#experience li');
  await expect(jobs.locator('h3')).toHaveText([
    'LujoNetwork', 'Limble', 'Streamline Media', 'Ataama', 'Ekko Media',
  ]);
  await expect(jobs.locator('.position-heading span')).toHaveText([
    'May 2026 – Present', 'Nov 2021 – Jan 2025', 'Nov 2019 – Oct 2021',
    'May 2017 – Apr 2019', 'Aug 2016 – Jan 2017',
  ]);
  const credentials = page.locator('#education li');
  await expect(credentials).toHaveCount(4);
  for (const [name, status] of [
    ['Bachelor’s degree in Communication', 'In progress'],
    ['Social Media Marketing Certificate', 'Expected February 2027'],
    ['Google Analytics Certification (GA4)', 'Earned December 4, 2026'],
    ['Associate of Applied Science', 'Completed 2015'],
  ]) {
    await expect(credentials.filter({ hasText: name })).toContainText(status);
  }
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`enlarged header controls and menu fit in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      await page.goto('/');
      await page.evaluate(async () => {
        document.documentElement.style.fontSize = '200%';
        await document.fonts.ready;
      });

      await expect(page.locator('[data-theme-toggle]')).toBeInViewport({ ratio: 1 });
      if (viewport.width < 1024) {
        const menu = page.locator('[data-menu-toggle]');
        await expect(menu).toBeInViewport({ ratio: 1 });
        await menu.click();
        const contact = page.locator('#mobile-navigation a[href="#contact"]');
        await contact.scrollIntoViewIfNeeded();
        await expect(contact).toBeInViewport({ ratio: 1 });
        await page.keyboard.press('Escape');
        await expect(menu).toBeFocused();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
    }
  });

  test(`enlarged tablet hero keeps words readable in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    await page.evaluate(async () => {
      document.documentElement.style.fontSize = '200%';
      await document.fonts.ready;
    });
    const actions = page.locator('.hero-actions a');
    await expect(actions).toHaveCount(2);
    for (const action of await actions.all()) {
      const lines = await action.evaluate((link) => {
        const style = getComputedStyle(link);
        const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
        return Math.round((link.clientHeight - padding) / parseFloat(style.lineHeight));
      });
      expect(lines).toBeLessThanOrEqual(2);
    }
  });
}
