const SEARCH_AND_AD_BOTS = [
  'Googlebot', 'Googlebot-Image', 'Googlebot-News', 'Googlebot-Video',
  'Google-InspectionTool', 'Mediapartners-Google', 'AdsBot-Google',
  'AdsBot-Google-Mobile', 'Storebot-Google', 'bingbot', 'BingPreview',
  'DuckDuckBot', 'Slurp',
];
// Link previews (share cards) fetch pages and images
const LINK_PREVIEW_BOTS = [
  'facebookexternalhit', 'Facebot', 'Twitterbot', 'LinkedInBot', 'Slackbot',
  'Slack-ImgProxy', 'WhatsApp', 'TelegramBot', 'Discordbot',
];
const PRIVATE_PATHS = ['/admin', '/private-page', '/api/'];

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://blog.pythonforall.com',
  generateRobotsTxt: true,
  sitemapSize: 70000,
  changefreq: 'daily',
  priority: 0.7,
  exclude: ['/admin', '/private-page'],
  robotsTxtOptions: {
    // Allow-list: only search engines, ad crawlers and link-preview fetchers may
    // crawl; the final "*" group blocks everything else (AI, scrapers, SEO tools,
    // unknown bots). next-sitemap joins an array userAgent into one invalid
    // comma-separated line, so emit one policy (one group) per bot. Never put
    // Googlebot / Mediapartners-Google in a disallow list.
    policies: [
      ...SEARCH_AND_AD_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: PRIVATE_PATHS })),
      ...LINK_PREVIEW_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: PRIVATE_PATHS })),
      { userAgent: '*', disallow: '/' },
    ],
  },
};
