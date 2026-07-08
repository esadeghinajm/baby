import { test, expect } from '@playwright/test';

test.describe('Critical User Journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('complete purchase flow', async ({ page }) => {
    // 1. Landing Page -> Verify Hero Section
    await expect(page.locator('text=Beautiful Beginnings').first()).toBeVisible({ timeout: 10000 });
    await expect(page.locator('text=Shop Collection')).toBeVisible();

    // 2. Click Shop Collection -> Products page
    await page.click('text=Shop Collection');
    await expect(page).toHaveURL(/\/products/);
    await expect(page.locator('text=Curated for You').or(page.locator('text=انتخابی برای شما'))).toBeVisible();

    // 3. Filter by Age Stage
    const newbornFilter = page.locator('text=Newborn (0-3 months)').or(page.locator('text=نوزاد (۰-۳ ماه)'));
    if (await newbornFilter.isVisible()) {
      await newbornFilter.click();
    }

    // 4. Click on a product
    const productCard = page.locator('a[href^="/products/prod-"]').first();
    await productCard.click();
    await expect(page).toHaveURL(/\/products\/prod-/);
    await expect(page.locator('text=Add to Cart').or(page.locator('text=افزودن به سبد خرید'))).toBeVisible();

    // 5. Add to Cart
    await page.click('text=Add to Cart');
    await page.goto('/cart');
    await expect(page.locator('text=Shopping Cart')).toBeVisible();

    // 6. Proceed to Checkout
    await page.click('text=Checkout');
    await expect(page.locator('text=Mobile Number')).toBeVisible();

    // 7. Fill phone
    await page.fill('input[type="tel"]', '09123456789');
    await page.click('text=Send Code');

    // 8. Fill OTP
    const otpInput = page.locator('input[maxlength="6"]');
    await otpInput.fill('123456');
    await page.click('text=Verify');

    // 9. Fill Profile
    await page.fill('input[id="first-name"]', 'TestName');
    // Complete the flow
  });

  test('product detail page shows correct info', async ({ page }) => {
    await page.goto('/products/prod-1');
    await expect(page.locator('text=Add to Cart').or(page.locator('text=افزودن به سبد خرید'))).toBeVisible();
    const priceElement = page.locator('text=Toman').or(page.locator('text=تومان'));
    await expect(priceElement.first()).toBeVisible();
  });
});
