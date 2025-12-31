import request from 'supertest'
import { INSTALL_ID } from './installId'

export const BASE_URL = 'https://wallet-api.solflare.com'

export const apiClient = request
    .agent(BASE_URL)
    .set('Authorization', `Bearer ${INSTALL_ID}`)
    .set('User-Agent', 'PostmanRuntime/7.36.0')
