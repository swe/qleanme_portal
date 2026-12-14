import { expect, test, type Page } from '@playwright/test';
import { calculateQuote, formatCad, presetArea } from '../../src/lib/pricing';
import { bookingWindow } from '../../src/lib/order';

const expected = calculateQuote({
    cleaning: 'regular',
    bedrooms: 2,
    bathrooms: 1,
    otherRooms: 0,
    areaSqft: presetArea(2, 1),
    cleaners: 2,
    addons: ['after-party'],
});

async function mockApis(page: Page) {
    await page.route('**/api/address/suggest**', (route) =>
        route.fulfill({
            json: {
                suggestions: [{ label: '1000 Beach Avenue', detail: 'Vancouver, BC V6E 4M2', city: 'Vancouver', unit: null }],
                source: 'mapbox',
            },
        })
    );
    await page.route('**/api/verification/status', (route) => route.fulfill({ json: { smsVerification: false } }));
}

async function fillFirstStep(page: Page) {
    const booking = page.locator('#booking');
    await booking.scrollIntoViewIfNeeded();
    await booking.getByLabel('When should we come over?').fill(bookingWindow().min);
    await booking.getByLabel('Arrival time').selectOption('10:00 AM');
    await expect(booking.getByLabel('Unit number')).toHaveCount(0);
    await booking.getByLabel('Address', { exact: true }).fill('1000 Beach');
    await booking.getByRole('option', { name: '1000 Beach Avenue, Vancouver, BC V6E 4M2' }).click();
    await booking.getByLabel('Unit number').fill('304');
    await booking.getByLabel('Buzzer code').fill('3041');
    await booking.getByRole('button', { name: 'More bedrooms' }).click();
    await booking.locator('.q-crew-option', { hasText: '2' }).click();
    await expect(booking.getByRole('radio', { name: '2 cleaners' })).toBeChecked();
    await booking.getByText('After-party cleanup').click();
}

test('the price updates and the order reaches checkout with the same total', async ({ page }) => {
    await mockApis(page);
    let checkoutBody: Record<string, unknown> | null = null;
    await page.route('**/api/checkout', async (route) => {
        checkoutBody = route.request().postDataJSON();
        await route.fulfill({ json: { url: '/payment/cancel' } });
    });

    await page.goto('/');
    await fillFirstStep(page);

    const booking = page.locator('#booking');
    await expect(booking.locator('.q-calc-total strong')).toHaveText(formatCad(expected.subtotal));

    await booking.locator('.q-calc-next, .q-bk-bar button').filter({ visible: true }).first().click();
    await expect(booking.getByLabel('Your name')).toBeVisible();

    await booking.getByLabel('Your name').fill('Test Person');
    await booking.getByLabel('Phone', { exact: true }).fill('6045550123');
    await booking.getByLabel('Email', { exact: true }).fill('test@example.com');
    const summary = booking.getByRole('complementary', { name: 'Your booking' });
    await expect(summary).toContainText(formatCad(expected.subtotal));
    await expect(summary).toContainText(formatCad(expected.gst));
    await expect(summary).toContainText(formatCad(expected.total));
    await expect(summary).toContainText('Two cleaners');

    await booking.getByRole('button', { name: new RegExp(`Pay ${formatCad(expected.total).replace('$', '\\$')}`) }).click();
    await page.waitForURL('**/payment/cancel');

    expect(checkoutBody).not.toBeNull();
    const body = checkoutBody as unknown as { quote: { bedrooms: number; cleaners: number; addons: string[] }; address: string; unit: string; buzzer: string; time: string };
    expect(body.quote.bedrooms).toBe(2);
    expect(body.quote.cleaners).toBe(2);
    expect(body.quote.addons).toEqual(['after-party']);
    expect(body.address).toBe('1000 Beach Avenue, Vancouver, BC V6E 4M2');
    expect(body.unit).toBe('304');
    expect(body.buzzer).toBe('3041');
    expect(body.time).toBe('10:00 AM');
});

test('addresses outside downtown are turned away', async ({ page }) => {
    await page.route('**/api/address/suggest**', (route) =>
        route.fulfill({
            json: {
                suggestions: [{ label: '4700 Kingsway', detail: 'Burnaby, BC V5H 4M1', city: 'Burnaby', unit: null }],
                source: 'mapbox',
            },
        })
    );
    await page.goto('/');
    const booking = page.locator('#booking');
    await booking.scrollIntoViewIfNeeded();
    await booking.getByLabel('When should we come over?').fill(bookingWindow().min);
    await booking.getByLabel('Arrival time').selectOption('10:00 AM');
    await booking.getByLabel('Address', { exact: true }).fill('4700 Kings');
    await booking.getByRole('option', { name: /4700 Kingsway/ }).click();
    await booking.getByLabel('Unit number').fill('304');
    await expect(booking.locator('#bk-address-hint')).toContainText('Not downtown');
    await booking.locator('.q-calc-next, .q-bk-bar button').filter({ visible: true }).first().click();
    await expect(booking.getByLabel('Your name')).toHaveCount(0);
});

test('missing details are flagged before going on', async ({ page }) => {
    await mockApis(page);
    await page.goto('/regular');
    const booking = page.locator('#booking');
    await booking.scrollIntoViewIfNeeded();
    await booking.locator('.q-calc-next, .q-bk-bar button').filter({ visible: true }).first().click();
    await expect(booking.getByLabel('When should we come over?')).toHaveAttribute('aria-invalid', 'true');
    await expect(booking.getByLabel('Your name')).toHaveCount(0);
});

test('a checkout failure is explained and nothing is charged', async ({ page }) => {
    await mockApis(page);
    await page.route('**/api/checkout', (route) =>
        route.fulfill({ status: 503, json: { error: 'Online payment is down. Call us to book.' } })
    );
    await page.goto('/deep');
    await fillFirstStep(page);
    const booking = page.locator('#booking');
    await booking.locator('.q-calc-next, .q-bk-bar button').filter({ visible: true }).first().click();
    await booking.getByLabel('Your name').fill('Test Person');
    await booking.getByLabel('Phone', { exact: true }).fill('6045550123');
    await booking.getByLabel('Email', { exact: true }).fill('test@example.com');
    await booking.getByRole('button', { name: /^Pay \$/ }).click();
    await expect(booking.getByRole('alert')).toHaveText('Online payment is down. Call us to book.');
});
