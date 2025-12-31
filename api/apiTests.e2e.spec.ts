import { getPortfolioTokens } from './client'
import { assertNonEmptyString, assertNumberOrNull, assertObject } from './assertions'

function extractTokens(body: any): any[] {
    return body.tokens
}

describe('API testing', () => {
    test('Devnet token validation', async () => {
        const res = await getPortfolioTokens({ network: 'devnet' })
        expect(res.status).toBe(200)

        const tokens = extractTokens(res.body)

        expect(tokens.length).toBeGreaterThan(1)

        for (const t of tokens) {
            assertNonEmptyString(t.mint, 'mint')

            assertNumberOrNull(t.totalUiAmount, 'totalUiAmount')

            if (t.coingeckoId !== undefined && t.coingeckoId !== null) {
                assertNonEmptyString(t.coingeckoId, 'coingeckoId')
            }

            if (t.price !== undefined && t.price !== null) {
                assertObject(t.price, 'price')
            }
        }
    })

    // there are more tokens so it fails
    test('SOL token validation', async () => {
        const res = await getPortfolioTokens()
        expect(res.status).toBe(200)

        const tokens = extractTokens(res.body)

        expect(tokens.length).toBe(1)

        const sol = tokens[0]

        expect(sol.name).toBe('Solana')
        expect(sol.symbol).toBe('SOL')
        expect(sol.mint).toBe('11111111111111111111111111111111')
        assertNumberOrNull(sol.totalUiAmount, 'totalUiAmount')

        if (sol.price !== undefined && sol.price !== null) {
            assertObject(sol.price, 'price')
        }
    })

    test('Break the API', async () => {
        const res = await getPortfolioTokens({
            address: 'wrong-test-address',
            network: 'devnet'
        })

        expect([400, 404]).toContain(res.status)

        const asString = JSON.stringify(res.body ?? {})
        expect(asString.length).toBeGreaterThan(2)
    })

    test('Returning to mainnet after switching to devnet', async () => {
        const r1 = await getPortfolioTokens({ network: 'mainnet' })
        expect(r1.status).toBe(200)
        const main1 = extractTokens(r1.body)

        const r2 = await getPortfolioTokens({ network: 'devnet' })
        expect(r2.status).toBe(200)
        const dev = extractTokens(r2.body)
        
        // fails because it has less tokens
        expect(dev.length).toBeGreaterThan(main1.length)

        const r3 = await getPortfolioTokens({ network: 'mainnet' })
        expect(r3.status).toBe(200)
        const main3 = extractTokens(r3.body)

        const stable = (t: any) => ({
            mint: t.mint,
            name: t.name,
            symbol: t.symbol,
            totalUiAmount: t.totalUiAmount
        })

        expect(main3.map(stable)).toEqual(main1.map(stable))
    })
})
