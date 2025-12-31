import { saveFailureScreenshot } from "./test/utils/utils"
const argv = process.argv
const isHeadless = argv.includes('--headless')

const browserArg = argv.find(a => a.startsWith('--browser='))?.split('=')[1]?.toLowerCase() ?? 'chrome'

const USER_AGENT =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

const isFirefox = browserArg === 'firefox'
const isChrome = browserArg === 'chrome'

if (!isChrome && !isFirefox) {
    throw new Error(`Unsupported --browser=${browserArg}. Use --browser=chrome or --browser=firefox`)
}

export const config: WebdriverIO.Config = {
    runner: 'local',
    tsConfigPath: './tsconfig.json',

    specs: ['./test/specs/**/*.ts'],
    maxInstances: 1,

    capabilities: [
        isChrome
            ? {
                browserName: 'chrome',
                'goog:chromeOptions': {
                    args: [
                        ...(isHeadless ? ['--headless=new'] : []),
                        '--window-size=1400,900',
                        `--user-agent=${USER_AGENT}`
                    ]
                }
            }
            : {
                browserName: 'firefox',
                'moz:firefoxOptions': {
                    args: [...(isHeadless ? ['-headless'] : [])],
                    prefs: { 'general.useragent.override': USER_AGENT }
                }
            }
    ],

    hostname: 'localhost',
    port: isChrome ? 9515 : 4444,
    path: '/',

    logLevel: 'info',
    bail: 0,
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    services: [],

    framework: 'mocha',
    reporters: ['spec'],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    afterTest: async function (test, context, { passed }) {
        if (!passed) {
            await saveFailureScreenshot(test.title)
        }
    }
}
