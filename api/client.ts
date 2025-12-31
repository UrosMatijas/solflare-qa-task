import { apiClient } from './httpClient'

export const ADDRESS = 'HuiTegTpNAU7EJXvn95HKEWBdFMtWZYko4yoFVQyCKUS'

export function getPortfolioTokens(params?: {
    address?: string
    network?: string
}) {
    const address = params?.address ?? ADDRESS
    const network = params?.network

    const req = apiClient.get(`/v3/portfolio/tokens/${address}`)

    if (network) {
        req.query({ network })
    }

    return req
}
