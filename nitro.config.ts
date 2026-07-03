import { defineNitroConfig } from "nitro/config";

export default defineNitroConfig({
  // Prerender the homepage so Cloudflare Pages serves static index.html.
  prerender: {
    routes: ["/"],
    crawlLinks: true,
  },
});
