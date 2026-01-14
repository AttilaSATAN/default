// import type { Config } from "@react-router/dev/config";

// export default {
//   // Config options...
//   // Server-side render by default, to enable SPA mode set this to `false`
//   ssr: true,
// } satisfies Config;


import type { Config } from "@react-router/dev/config";

export default {
    // Can be omitted - defaults to true
    ssr: false,
    appDirectory: "src",
    // all static paths (no dynamic segments like "/post/:slug")
    // prerender: true,



} satisfies Config;