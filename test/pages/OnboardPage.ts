import BasePage from './BasePage'
import { generateRandomPassword } from '../utils/utils'

class OnboardPage extends BasePage {
    private readonly url = 'https://solflare.com/onboard'

    async openOnboard(): Promise<void> {
        await this.open(this.url)
    }

    async clickNewWallet(): Promise<void> {
        await this.clickByTestId('[data-testid="btn-need-new-wallet"]')
    }

    async readRecoveryPhraseWords(): Promise<string[]> {
        const words: string[] = []

        for (let i = 1; i <= 12; i++) {
            const input = await $(`[data-testid="input-recovery-phrase-${i}"]`)
            await input.waitForDisplayed({ timeout: 20000 })

            const value = await input.getValue()
            words.push(value.trim())
        }

        return words
    }

    async clickSavedRecoveryPhrase(): Promise<void> {
        await this.clickByTestId('[data-testid="btn-saved-my-recovery-phrase"]')
    }

    async typeRecoveryPhrase(words: string[]): Promise<void> {
        for (let i = 1; i <= 12; i++) {
            const input = await $(`[data-testid="input-recovery-phrase-${i}"]`)
            await input.setValue(words[i - 1])
        }
    }

    async clickContinue(): Promise<void> {
        await this.clickByTestId('[data-testid="btn-continue"]')
    }

    async insertNewPassword(): Promise<string> {
        const pass = await generateRandomPassword(12)

        const passInput = await $('[data-testid="input-new-password"]')
        await passInput.setValue(pass)

        return pass
    }

    async insertRepeatPassword(pass: string): Promise<void> {
        const passInput = await $('[data-testid="input-repeat-password"]')
        await passInput.setValue(pass)
    }

    async clickIAgreeLetsGo(): Promise<void> {
        await this.clickByTestId('[data-testid="btn-explore"]')
    }
}

export default new OnboardPage()
