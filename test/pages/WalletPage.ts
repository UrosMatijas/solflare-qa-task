import BasePage from './BasePage'

class WalletPage extends BasePage {

    async openWalletManagement(): Promise<void> {
        await this.clickByTestId('[data-testid="icon-section-wallet-picker-arrow-right"]')
    }

    async verifyWalletDisplayed(walletName: string): Promise<void> {
        const section = await $('[data-testid="section-hero-content"]')
        await section.waitForDisplayed({ timeout: 20000 })

        const wallets = await $$('[data-testid="list-item-m-title"]')
        for (const wallet of wallets) {
            const text = (await wallet.getText()).trim()
            if (text === walletName) return
        }
        throw new Error('"Main Wallet" was not found in wallets')
    }

    async addWallet(): Promise<void> {
        await this.clickByTestId('[data-testid="icon-btn-add"]')
    }

    async openManageRecoveryPhrase(): Promise<void> {
        await this.addWallet()
        await this.clickByTestId('[data-testid="li-add-wallet-mnemonic-manage"]')
    }

    async verifyFirstToggleDisabledAndOn(): Promise<void> {
        const switchesList = await $('[data-testid="virtuoso-item-list"]')
        await switchesList.waitForDisplayed({ timeout: 5000 })

        const switches = await $$('[role="switch"]')
        const first = switches[0]

        const disabled = await first.getAttribute('disabled')

        if (disabled === null) {
            throw new Error('First switch not disabled')
        }

        const ariaChecked = await first.getAttribute('aria-checked')

        if (ariaChecked !== 'true') {
            throw new Error('Switch not checked')
        }
    }

    async selectThirdAndFourthListItem(): Promise<void> {
        const switches = await $$('[role="switch"]')
        const third = switches[2]
        const fourth = switches[3]

        await third.click()
        await fourth.click()
    }

    async clickSave(): Promise<void> {
        await this.clickByTestId('[data-testid="btn-save"]')
    }
}

export default new WalletPage()
