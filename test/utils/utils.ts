import fs from 'node:fs'
import path from 'node:path'

function safe(name: string) {
  return name.replace(/[<>:"/\\|?*\x00-\x1F]/g, '_').slice(0, 160)
}

export async function saveFailureScreenshot(testTitle: string) {
  const dir = path.resolve(process.cwd(), 'artifacts', 'screenshots')
  fs.mkdirSync(dir, { recursive: true })

  const filename = `${new Date().toISOString().replace(/[:.]/g, '-')}_${safe(testTitle)}.png`
  const fullPath = path.join(dir, filename)

  await browser.saveScreenshot(fullPath)
}

export async function generateRandomPassword(length: number): Promise<string> {
    if (length < 4) {
        throw new Error('Password length must be at least 4')
    }

    const lower = 'abcdefghijklmnopqrstuvwxyz'
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const numbers = '0123456789'
    const symbols = '!@#$%^&*()-_=+[]{};:,.<>?'

    const all = lower + upper + numbers + symbols

    const passwordChars: string[] = [
        lower[randomIndex(lower.length)],
        upper[randomIndex(upper.length)],
        numbers[randomIndex(numbers.length)],
        symbols[randomIndex(symbols.length)],
    ]

    for (let i = passwordChars.length; i < length; i++) {
        passwordChars.push(all[randomIndex(all.length)])
    }

    return shuffle(passwordChars).join('')
}

function randomIndex(max: number): number {
    return Math.floor(Math.random() * max)
}

function shuffle(array: string[]): string[] {
    for (let i = array.length - 1; i > 0; i--) {
        const j = randomIndex(i + 1)
            ;[array[i], array[j]] = [array[j], array[i]]
    }
    return array
}
