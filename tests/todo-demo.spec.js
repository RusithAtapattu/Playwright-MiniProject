import { test, expect } from '@playwright/test';

test('test to-do app @sanity', async ({ page }) => {
    await page.goto('https://todomvc.com/examples/react/dist/');
    await page.getByTestId('text-input').click();
    await page.getByTestId('text-input').fill('Buy grocery');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('go for a walk');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('learn something new');
    await page.getByTestId('text-input').press('Enter');
    await page.getByTestId('text-input').fill('rest');
    await page.getByTestId('text-input').press('Enter');
    await page.getByRole('listitem').filter({ hasText: 'Buy grocery' }).getByTestId('todo-item-toggle').check();
    await page.getByRole('listitem').filter({ hasText: 'learn something new' }).getByTestId('todo-item-toggle').check();
    await page.getByRole('link', { name: 'Active' }).click();
    await page.getByRole('link', { name: 'Completed' }).click();
    await page.getByRole('link', { name: 'Active' }).click();
    await expect(page.getByText('rest')).toBeVisible();
    await expect(page.getByTestId('todo-list')).toContainText('go for a walk');
    await page.getByRole('button', { name: 'Clear completed' }).click();
    await page.getByRole('link', { name: 'All' }).click();
    await expect(page.locator('.todo-list li')).toHaveCount(4);
});