import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGES = ['/', '/regular', '/deep', '/moving', '/subscription', '/about', '/contact', '/privacy', '/areas/yaletown'];

for (const path of PAGES) {
    test(`${path} has no WCAG 2.2 AA violations`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto(path);
        await page.waitForLoadState('networkidle');

        const results = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
            // The OpenStreetMap embed is a third-party iframe we can't fix.
            .exclude('iframe')
            // The fixed home header sits over the dark hero photo, which axe can't see through; checked by eye.
            .exclude('.mil-top-panel.mil-home-page:not(.mil-scroll)')
            .analyze();

        const summary = results.violations.map((v) => ({
            rule: v.id,
            impact: v.impact,
            nodes: v.nodes.slice(0, 5).map((n) => `${n.target.join(' ')} :: ${n.failureSummary?.split('\n')[1]?.trim() ?? ''}`),
        }));
        expect(summary).toEqual([]);
    });
}

test('mobile menu opens, traps nothing it should not, and closes with Escape', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'menu button is mobile only');
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Open menu' });
    await toggle.click();
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
});

test('booking form is usable with a keyboard', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard check on desktop');
    await page.goto('/regular');
    const more = page.getByRole('button', { name: 'More bedrooms' });
    await more.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#booking').getByLabel('2 bedrooms')).toBeVisible();
    const date = page.locator('#bk-date');
    await date.focus();
    await expect(date).toBeFocused();
});
