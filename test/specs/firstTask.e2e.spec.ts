import onboardPage from '../pages/OnboardPage'
import walletPage from '../pages/WalletPage'

describe('E2E test', () => {
    it('completes onboarding and manages recovery phrase wallets', async () => {
        await onboardPage.openOnboard()
        await onboardPage.clickNewWallet()
        const recoveryPhrase = await onboardPage.readRecoveryPhraseWords()
        await onboardPage.clickSavedRecoveryPhrase()
        await onboardPage.typeRecoveryPhrase(recoveryPhrase)
        await onboardPage.clickContinue()
        const pass = await onboardPage.insertNewPassword()
        await onboardPage.insertRepeatPassword(pass)
        await onboardPage.clickContinue()
        await onboardPage.clickIAgreeLetsGo()

        await walletPage.openWalletManagement()
        await walletPage.verifyWalletDisplayed('Main Wallet')
        await walletPage.openManageRecoveryPhrase()
        await walletPage.verifyFirstToggleDisabledAndOn()
        await walletPage.selectThirdAndFourthListItem()
        await walletPage.clickSave()

        await walletPage.verifyWalletDisplayed('Main Wallet')
        await walletPage.verifyWalletDisplayed('Wallet 2')
        await walletPage.verifyWalletDisplayed('Wallet 3')
    })
})
