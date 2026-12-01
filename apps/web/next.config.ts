import type { NextConfig } from 'next'
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'

const config: NextConfig = {
  // The service worker must never be cached and may only load same-origin scripts.
  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [
          { key: 'Content-Type', value: 'application/javascript; charset=utf-8' },
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Content-Security-Policy', value: "default-src 'self'; script-src 'self'" },
        ],
      },
    ]
  },
}

export default config

// Cloudflare: OpenNext adapts the build for Workers. Next.js lists a verified Cloudflare adapter on the
// Adapter API (`adapterPath`) as in progress; switch to it once it ships.
initOpenNextCloudflareForDev()
