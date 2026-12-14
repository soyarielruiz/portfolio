import { expect, test } from '@playwright/test';

test('shows the hero first and reveals the compact header after scrolling past it', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: 'Ariel Alejandro Ruiz' })).toBeVisible();
  await expect(page.getByRole('banner')).toBeHidden();
  await page.locator('footer').scrollIntoViewIfNeeded();
  await expect(page.getByRole('banner')).toBeVisible();
  await expect(page.getByRole('contentinfo')).toBeVisible();
});

for (const width of [375, 390, 768, 1280]) {
  test(`keeps controls usable and avoids horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    for (const control of await page.getByRole('button').all()) {
      const box = await control.boundingBox();
      expect(box).not.toBeNull();
      if (!box) throw new Error('Control is not visible');
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }

    const cv = page.getByRole('main').getByRole('link', { name: 'Download CV' });
    const box = await cv.boundingBox();
    expect(box).not.toBeNull();
    if (!box) throw new Error('CV link is not visible');
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
  });
}

test('expands architecture as a vertical flow on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto('/');

  await page.getByRole('heading', { name: 'Serverless Analytics Platform' }).scrollIntoViewIfNeeded();
  const toggle = page.getByRole('button', { name: 'View architecture' });
  await toggle.scrollIntoViewIfNeeded();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');

  const architecture = page.getByRole('list', { name: 'Comms Tracking Architecture' });
  await expect(architecture).toBeVisible();
  await expect(architecture.getByText('Sparkpost Webhook')).toBeVisible();
  await expect(architecture.getByText('Dashboard')).toBeVisible();
});

test('loads architecture resources only when needed', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  const requests: string[] = [];
  page.on('request', (request) => {
    if (/Mermaid(Diagram|Flowchart)-|eventbrite-comms-tracking\.mmd/.test(request.url())) {
      requests.push(request.url());
    }
  });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(requests).toEqual([]);

  await page.getByRole('heading', { name: 'Serverless Analytics Platform' }).scrollIntoViewIfNeeded();
  const toggle = page.getByRole('button', { name: 'View architecture' });
  await expect(toggle).toBeVisible();
  expect(requests.some((url) => url.includes('MermaidDiagram-'))).toBe(true);
  expect(requests.some((url) => /MermaidFlowchart-|eventbrite-comms-tracking\.mmd/.test(url))).toBe(false);

  await toggle.click();
  await expect(page.getByRole('list', { name: 'Comms Tracking Architecture' })).toBeVisible();
  expect(requests.some((url) => url.includes('MermaidFlowchart-'))).toBe(true);
  expect(requests.some((url) => url.includes('eventbrite-comms-tracking.mmd'))).toBe(true);
});

test('loads the desktop architecture when its card enters the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const requests: string[] = [];
  page.on('request', (request) => {
    if (/Mermaid(Diagram|Flowchart)-|eventbrite-comms-tracking\.mmd/.test(request.url())) {
      requests.push(request.url());
    }
  });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(requests).toEqual([]);
  await page.getByRole('heading', { name: 'Serverless Analytics Platform' }).scrollIntoViewIfNeeded();
  await expect(page.getByRole('img', { name: 'Comms Tracking Architecture' })).toBeVisible();
  expect(requests.some((url) => url.includes('MermaidFlowchart-'))).toBe(true);
});

test('serves the CV for the selected domain', async ({ page, request }) => {
  await page.goto('/');
  const cv = page.getByRole('main').getByRole('link', { name: 'Download CV' });
  await page.getByRole('button', { name: 'Platform', exact: true }).click();
  const platformPath = await cv.getAttribute('href');
  expect(platformPath).toBeTruthy();
  if (!platformPath) throw new Error('Platform CV link is missing');
  expect(platformPath).toContain('Ariel_Ruiz_Resume_Infra_EN.pdf');
  expect((await request.get(new URL(platformPath, page.url()).href)).ok()).toBe(true);

  await page.getByRole('button', { name: 'AI/Agentic' }).click();
  const aiPath = await cv.getAttribute('href');
  expect(aiPath).toBeTruthy();
  expect(aiPath).not.toBe(platformPath);
  if (!aiPath) throw new Error('AI CV link is missing');
  expect((await request.get(new URL(aiPath, page.url()).href)).ok()).toBe(true);
  await expect(page.getByRole('heading', { name: 'Frávega Tech' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Toolbox' })).toHaveCount(0);
  await page.getByRole('button', { name: 'ES', exact: true }).click();
  const spanishPath = await page.getByRole('main').getByRole('link', { name: 'Descargar CV' }).getAttribute('href');
  expect(spanishPath).toBeTruthy();
  if (!spanishPath) throw new Error('Spanish CV link is missing');
  expect(spanishPath).toContain('Ariel_Ruiz_CV_BE_ES.pdf');
  expect((await request.get(new URL(spanishPath, page.url()).href)).ok()).toBe(true);
  await expect(page.getByRole('heading', { name: 'Plataforma de Analítica Serverless' })).toBeVisible();
});
