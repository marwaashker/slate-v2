import { clerk } from '@clerk/testing/playwright'
import { expect, test } from '@playwright/test'

test('a signed-in user can add a task, keep it after reload, and delete it', async ({ page }) => {
  const label = `e2e task ${Date.now()}`

  await page.goto('/sign-in')
  await clerk.signIn({ page, emailAddress: process.env.E2E_CLERK_USER_EMAIL! })

  const tasksLoaded = page.waitForResponse(
    r => r.url().includes('/rest/v1/tasks') && r.request().method() === 'GET',
  )
  await page.goto('/')
  await tasksLoaded

  // add
  const input = page.getByPlaceholder('Add a task…').first()
  await input.fill(label)

  const saved = page.waitForResponse(
    r => r.url().includes('/rest/v1/tasks') && r.request().method() === 'POST',
  )
  await input.press('Enter')
  const response = await saved
  expect(response.status()).toBe(201)
  await expect(page.getByText(label)).toHaveCount(1) // exactly once

  // reload: if it is still there, it was saved in Supabase
  await page.reload()
  await expect(page.getByText(label)).toHaveCount(1)

  // clean up
  await page
    .locator('li', { hasText: label })
    .getByRole('button', { name: 'Delete task' })
    .click()
  await expect(page.getByText(label)).toHaveCount(0)
})