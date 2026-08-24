import nextra from 'nextra'

const withNextra = nextra({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx',
  defaultShowCopyCode: true,
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Route precedence: Nextra static & doc routes take precedence.
  // Dynamic wiki articles or CMS paths fall through or proxy via rewrites.
  async rewrites() {
    return {
      fallback: [
        {
          source: '/w/:path*',
          destination: `${process.env.NEXT_PUBLIC_CMS_URL || 'https://cms.yonda.wiki'}/:path*`,
        },
        {
          source: '/api/v1/:path*',
          destination: `${process.env.NEXT_PUBLIC_API_URL || 'https://api.yonda.wiki'}/:path*`,
        },
      ],
    }
  },
}

export default withNextra(nextConfig)
