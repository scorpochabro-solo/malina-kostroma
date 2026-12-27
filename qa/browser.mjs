import { chromium, webkit } from 'playwright'
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'

export async function launch(engine = 'chromium', options = {}) {
  const isApple = engine === 'webkit'
  const type = isApple ? webkit : chromium
  const cache = homedir() + '/Library/Caches/ms-playwright/'
  const cachedBinary = cache + (isApple
    ? 'webkit-2388/pw_run.sh'
    : 'chromium-1254/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')
  const fallback = !existsSync(type.executablePath()) && existsSync(cachedBinary) ? cachedBinary : undefined
  return type.launch({ executablePath: process.env.BROWSER_PATH || fallback, ...options })
}

export const localURL = process.env.BASE_URL ?? 'http://127.0.0.1:5188/'
