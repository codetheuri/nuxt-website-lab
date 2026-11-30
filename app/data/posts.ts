export interface BlogPost {
  slug: string
  title: string
  publishedAt: string
  excerpt: string
  paragraphs: string[]
}

export const posts: BlogPost[] = [
  {
    slug: 'structuring-nuxt-config-for-multi-client-launches',
    title: 'Structuring Nuxt Config for Multi-Client Launches',
    publishedAt: 'Nov 2026',
    excerpt: 'Keeping runtime config and container builds predictable across deployments.',
    paragraphs: [
      'Keep environment-driven settings in runtimeConfig and inject secrets at runtime rather than baking them into client bundles.',
      'Test production builds in Docker early so server routes and bundler options behave the same way outside local dev.',
    ],
  },
  {
    slug: 'ssr-safe-dark-mode-without-hydration-flicker',
    title: 'SSR-Safe Dark Mode Without Hydration Flicker',
    publishedAt: 'Nov 2026',
    excerpt: 'Syncing theme state cleanly on initial render without jarring flashes.',
    paragraphs: [
      'Apply the saved theme class before hydration so initial paint matches what the user expects.',
      'Keep toggle state reactive on the client so switching themes stays instant after load.',
    ],
  },
  {
    slug: 'designing-simple-workflows-for-small-teams',
    title: 'Designing Simple Workflows for Small Teams',
    publishedAt: 'Nov 2026',
    excerpt: 'Shipping reliable features with clear server endpoints and minimal overhead.',
    paragraphs: [
      'Start with a focused end-to-end flow—like validated server routes writing straight to your database.',
      'Add extra layers only when real traffic or team size actually calls for them.',
    ],
  },
]