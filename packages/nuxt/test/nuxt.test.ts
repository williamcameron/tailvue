import { fileURLToPath } from 'node:url'
import { createPage, fetch, setup, url } from '@nuxt/test-utils/e2e'
import { describe, expect, it } from 'vitest'

describe('Tailvue in Nuxt 4', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('../playground', import.meta.url)),
    browser: true,
    browserOptions: {
      type: 'chromium',
      launch: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
        ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
        : {},
    },
  })

  it('renders the registered button on the server', async () => {
    const response = await fetch('/')
    expect(response.status).toBe(200)
    const html = await response.text()
    expect(html).toMatch(/<button[^>]*>.*?Show toast.*?<\/button>/)
    expect(html).toContain('Tailvue Nuxt 4 playground')
  })

  it('hydrates and opens a styled toast and modal in the browser', async () => {
    const page = await createPage()
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error' || /hydration.*mismatch/i.test(message.text())) errors.push(message.text())
    })
    await page.goto(url('/'), { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Show toast' }).click()
    const toast = page.getByText('Hello from Tailvue')
    await toast.waitFor({ state: 'visible' })
    expect(await toast.isVisible()).toBe(true)
    expect(await page.locator('#toasts').evaluate(el => getComputedStyle(el.parentElement!).position)).toBe('fixed')
    await page.getByRole('button', { name: 'Close' }).click()
    await toast.waitFor({ state: 'hidden' })
    await page.getByRole('button', { name: 'Show modal' }).click()
    const modal = page.getByRole('dialog')
    await modal.waitFor({ state: 'visible' })
    expect(await modal.getByText('Tailvue modal').isVisible()).toBe(true)
    await page.keyboard.press('Escape')
    await modal.waitFor({ state: 'hidden' })
    expect(errors).toEqual([])
    await page.close()
  })
})
