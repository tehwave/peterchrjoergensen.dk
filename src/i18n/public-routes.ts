export const BLOG_TRANSLATION_KEYS = [
  "adding-comments-with-giscus",
  "building-performance-first-websites",
  "gm48-for-gamemaker-behind-the-scenes",
  "godot-cli-on-macos-zsh",
  "localizing-this-website-without-changing-its-urls",
  "quick-dirty-webrtc-manual-signaling",
  "quickpay-cli-payment-callbacks-localhost",
  "rebuilt-my-site-with-astro",
  "welcome",
  "word-prediction-for-claude-code",
  "wow-fishing-addon-with-claude",
] as const;

export const PROJECT_TRANSLATION_KEYS = ["browser-multiplayer", "github-brick-breaker", "quickpay-cli"] as const;

export const DANISH_BLOG_TRANSLATION_KEYS = [...BLOG_TRANSLATION_KEYS] as const;
export const DANISH_PROJECT_TRANSLATION_KEYS = [...PROJECT_TRANSLATION_KEYS] as const;

export const PUBLIC_CONTENT_PATHS = [
  "/",
  "/blog/",
  ...BLOG_TRANSLATION_KEYS.map((translationKey) => `/blog/${translationKey}/`),
  ...PROJECT_TRANSLATION_KEYS.map((translationKey) => `/projects/${translationKey}/`),
] as const;

export const DANISH_CONTENT_PATHS = new Set<string>([
  "/",
  "/blog/",
  ...DANISH_BLOG_TRANSLATION_KEYS.map((translationKey) => `/blog/${translationKey}/`),
  ...DANISH_PROJECT_TRANSLATION_KEYS.map((translationKey) => `/projects/${translationKey}/`),
]);
