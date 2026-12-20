import { clerkSetup } from '@clerk/testing/playwright'
import { test as setup } from '@playwright/test'

setup('configure Clerk for tests', async () => {
  await clerkSetup()
})