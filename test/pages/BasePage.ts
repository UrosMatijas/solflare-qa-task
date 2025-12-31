export default class BasePage {

  async open(url: string): Promise<void> {
    await browser.url(url)
  }

  async clickByTestId(testId: string): Promise<void> {
    const el = await $(testId)
    await el.waitForExist({ timeout: 10000 })
    await el.waitForClickable({ timeout: 10000 })
    await el.click()
  }
}
