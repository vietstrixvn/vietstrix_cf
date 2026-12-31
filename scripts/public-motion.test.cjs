// Run against a production build with Playwright available on NODE_PATH.
// node --test scripts/public-motion.test.cjs
/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS test with an external Playwright installation */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const baseURL = process.env.TEST_ORIGIN || 'http://localhost:3000';

test('public motion and static content', async (t) => {
  const browser = await chromium.launch({ channel: 'chrome' });
  t.after(() => browser.close());

  for (const [path, width, javaScriptEnabled, reducedMotion] of [
    ['/', 1440, true, 'no-preference'],
    ['/vi', 390, true, 'no-preference'],
    ['/', 1440, false, 'no-preference'],
    ['/vi', 1440, true, 'reduce'],
    ['/', 390, true, 'reduce'],
  ]) {
    await t.test([path, width, javaScriptEnabled, reducedMotion].join(' '), async (t) => {
      const page = await browser.newPage({
        baseURL, viewport: { width, height: 850 }, javaScriptEnabled, reducedMotion,
      });
      t.after(() => page.close());
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.setDefaultTimeout(6000);
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
      assert.equal(response.status(), 200);
      await page.locator('h1').waitFor();
      const animated = javaScriptEnabled;
      await page.locator(animated ? '[data-motion="on"]' : '[data-motion="off"]').waitFor();
      assert.equal(await page.locator('header button').filter({ hasText: /hiệu ứng|enable motion|disable motion/i }).count(), 0);
      await page.locator('h1').evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
      assert.equal(await page.locator('h1').evaluate(el => getComputedStyle(el).opacity), '1');
      assert.ok(await page.locator('h1').innerText());
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      assert.deepEqual(await page.locator('.counter-value').allTextContents(), ['8760', '15', '100', '98']);
      assert.equal(await page.locator('.illustration > div').count(), 0);

      if (!animated || width < 1024) {
        assert.equal(await page.locator('.hero-background canvas').count(), 0);
        assert.equal(await page.locator('.service-list h3:visible').count(), 7);
      } else {
        await page.locator('.pin-spacer .service-stack').waitFor();
        await page.evaluate(() => window.scrollTo(0, 240));
        await page.waitForFunction(() => {
          const pixels = Array.from(document.querySelectorAll('.home-hero > svg path'), p => getComputedStyle(p).opacity);
          return pixels.includes('1') && pixels.includes('0');
        });
        await page.evaluate(() => window.scrollTo(0, 600));
        await page.waitForFunction(() => {
          const svg = document.querySelector('.home-hero > svg');
          const paths = Array.from(svg.querySelectorAll('path'));
          const gap = document.querySelector('#examples-heading').getBoundingClientRect().top - svg.getBoundingClientRect().bottom;
          // The last row still needs a blue opening after the white tiles settle.
          return gap <= 36 && paths.every(path => getComputedStyle(path).opacity === '1') &&
            !paths.some(path => path.isPointInFill(new DOMPoint(17.5, 4.5)));
        });
        for (const pixels of await page.locator('.hero-background canvas').evaluateAll(
          list => list.map(canvas => canvas.width * canvas.height)
        )) assert.ok(pixels <= 2010000);
      }
      const logo = page.locator('#about .brand-model');
      await logo.scrollIntoViewIfNeeded();
      if (animated) {
        await logo.locator('canvas[data-ready="true"]').waitFor();
        await page.waitForTimeout(1700);
        const first = await logo.screenshot();
        await page.waitForTimeout(450);
        assert.notDeepEqual(await logo.screenshot(), first, 'the 3D logo should rotate');
      } else {
        assert.equal(await logo.locator('canvas').count(), 0);
        assert.match(await logo.evaluate(el => getComputedStyle(el).backgroundImage), /logo.svg/);
      }
      await page.locator('#services').scrollIntoViewIfNeeded();
      if (animated) {
        const desktop = width >= 1024;
        const count = await page.locator('.service-stack h3').count();
        assert.equal(count, 7);
        for (let i = 0; i < count; i++) {
          if (desktop) {
            await page.locator('.pin-spacer:has(.service-stack)').evaluate((pin, { index, count }) => {
              const start = scrollY + pin.getBoundingClientRect().top;
              window.scrollTo(0, start + (pin.offsetHeight - innerHeight) * (index + 0.5) / count);
            }, { index: i, count });
            await page.waitForFunction(index =>
              document.querySelectorAll('.service-stack h3')[index].parentElement.classList.contains('opacity-100'), i);
          } else {
            await page.locator('.service-art').nth(i).scrollIntoViewIfNeeded();
          }
          const card = desktop ? page.locator('.service-stack .illustration > :is(div, svg)')
            : page.locator('.service-art').nth(i).locator('.illustration > :is(div, svg)');
          await card.waitFor();
          assert.ok(await card.evaluate(el => el.clientWidth >= el.parentElement.clientWidth * 0.95),
            'Service ' + (i + 1) + ' should fill the illustration area');
        }
      } else assert.equal(await page.locator('.illustration > div').count(), 0);
      await page.locator('.counter-value').first().scrollIntoViewIfNeeded();
      if (animated) await page.locator('#our-value .enter-view').first().waitFor();
      if (animated) await page.waitForFunction(() => document.querySelector('.counter-value').textContent === '8760');
      await page.locator('#cta').scrollIntoViewIfNeeded();
      if (animated) assert.equal(await logo.locator('canvas[data-ready="true"]').count(), 1);
      await page.locator('.illustration > div').first().waitFor({ state: 'detached' });
      assert.deepEqual(errors, []);
    });
  }
});

test('guest can explore projects and continue the sales example', async t => {
  const browser = await chromium.launch({ channel: 'chrome' });
  t.after(() => browser.close());
  for (const [path, width] of [['/vi', 360], ['/', 1366]]) {
    const page = await browser.newPage({ baseURL, viewport: { width, height: 768 } });
    page.setDefaultTimeout(8000);
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    await page.locator('#cookie-decline-btn').waitFor();
    const banner = await page.locator('#cookie-consent-banner').boundingBox();
    const buttons = await page.locator('.hero-buttons').boundingBox();
    assert.ok(buttons.y + buttons.height <= banner.y);
    const next = page.locator('.home-hero button[aria-label="Dự án sau"], .home-hero button[aria-label="Next project"]');
    if (await next.count()) {
      const work = page.locator('.home-hero a:has(img)');
      const before = await work.getAttribute('href');
      await next.click();
      assert.notEqual(await work.getAttribute('href'), before);
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.locator('.hero-buttons a[href$="#examples"]').click();
    await page.waitForFunction(() => {
      const top = document.querySelector('#examples').getBoundingClientRect().top;
      return top > 150 && top < innerHeight;
    });
    await page.waitForFunction(() => document.activeElement?.id === 'examples');
    await page.waitForFunction(() => {
      const cards = document.querySelectorAll('#examples article[data-playing="true"]');
      return cards.length === 2 && Array.from(cards).every(card =>
        card.querySelector('[role="group"]').getAnimations({ subtree: true }).some(a => a.playState === 'running'));
    });
    assert.ok(await page.locator('#cookie-consent-banner').evaluate(el => {
      const { top, bottom } = el.getBoundingClientRect();
      return top > 0 && bottom <= innerHeight && getComputedStyle(el).position === 'fixed';
    }));
    const projects = path === '/vi' ? '/vi/du-an' : '/projects';
    assert.equal(await page.locator('#examples a').first().getAttribute('href'), projects);
    const chat = page.locator('#examples article').last();
    await chat.getByRole('button', { name: /Xem tiếp|Next example/ }).click();
    await chat.getByRole('button', { name: /Xem hội thoại|View conversation/ }).click();
    const dialog = page.getByRole('dialog').filter({ hasText: 'Minh An' });
    await dialog.waitFor();
    assert.match(await dialog.locator('[aria-pressed="true"]').innerText(), /Minh An/);
    await dialog.locator('[aria-pressed]').last().click();
    assert.match(await dialog.locator('[aria-live]').innerText(), /An Ph[uú]/);
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
    await page.close();
  }
});

test('contact links open the localized form', async (t) => {
  const browser = await chromium.launch({ channel: 'chrome' });
  t.after(() => browser.close());
  for (const [path, width, selector] of [
    ['/about-us', 1366, 'a[data-slot="button"]'],
    ['/vi/gioi-thieu', 390, '.workflow-container a'],
    ['/vi', 390, '.hero-buttons a[href$="#contact-form"]'],
    ['/services', 1366, 'a[data-slot="button"]'],
    ['/vi/gioi-thieu', 390, 'header a[href="/vi/lien-he"]:visible'],
  ]) {
    await t.test(path + ' ' + selector, async (t) => {
      const page = await browser.newPage({ baseURL, viewport: { width, height: 844 } });
      t.after(() => page.close());
      page.setDefaultTimeout(6500);
      await page.addInitScript(() => localStorage.setItem('vietstrix_cookie_consent', 'declined'));
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      await page.locator('[data-motion="on"]').waitFor();
      if (selector.startsWith('header')) await page.locator('#mobile-menu-btn').click();
      const target = path.startsWith('/vi') ? '/vi/lien-he' : '/contact-us';
      const link = page.locator(selector);
      const destination = path === '/vi' ? target + '#contact-form' : target;
      assert.equal(await link.getAttribute('href'), destination);
      await link.click();
      await page.waitForURL(new URL(destination, baseURL).href, { waitUntil: 'domcontentloaded' });
      if (destination === target) await page.locator('a[href="#contact-form"]').click();
      const contact = page.locator('#contact-form');
      await contact.waitFor();
      await contact.locator('input[name="full_name"]').fill('Test');
      await contact.locator('textarea[name="message"]').fill('Test message');
      if (await contact.locator('a[href="mailto:contact@vietstrix.com"]').count()) {
        assert.equal(await page.locator('iframe[src*="recaptcha"]').count(), 0);
        assert.ok(await contact.locator('button[type="submit"]').isDisabled());
      } else {
        await contact.locator('iframe[src*="recaptcha"]').first().waitFor();
        assert.ok(await contact.locator('button[type="submit"]').isEnabled());
      }
      if (path === '/about-us') await page.waitForTimeout(3500);
      await contact.scrollIntoViewIfNeeded();
      assert.ok(await contact.isVisible());
      assert.deepEqual(errors, []);
    });
  }
});

test('About workflow keeps the cards below its heading', async (t) => {
  const browser = await chromium.launch({ channel: 'chrome' });
  t.after(() => browser.close());
  for (const height of [650, 800]) {
    const page = await browser.newPage({ baseURL, viewport: { width: 1366, height } });
    page.setDefaultTimeout(6000);
    await page.goto('/vi/gioi-thieu', { waitUntil: 'domcontentloaded' });
    await page.locator('.brand-model canvas[data-ready="true"]').waitFor();
    const row = page.locator('.story-row').first();
    await row.scrollIntoViewIfNeeded();
    await page.locator('.story-row.enter-view').first().waitFor();
    assert.equal(await row.locator('.story-line').evaluate(el => getComputedStyle(el).animationName), 'draw-divider');
    const workflow = page.locator('.workflow-container');
    if (height >= 760) {
      await page.locator('.pin-spacer .workflow-container').waitFor();
      await workflow.evaluate(el => {
        const pin = el.parentElement;
        scrollTo(0, scrollY + pin.getBoundingClientRect().bottom - innerHeight - 2);
      });
      await page.waitForFunction(() => {
        const transform = getComputedStyle(document.querySelector('.parallax-static')).transform;
        return new DOMMatrix(transform).m42 < 2;
      });
    } else {
      assert.equal(await page.locator('.pin-spacer .workflow-container').count(), 0);
      await workflow.scrollIntoViewIfNeeded();
    }
    const clearance = await workflow.evaluate(el =>
      el.querySelector('.parallax-up').getBoundingClientRect().top -
      el.querySelector('h2').getBoundingClientRect().bottom);
    assert.ok(clearance >= 24, 'Workflow overlaps at height ' + height);
    await page.close();
  }
});
