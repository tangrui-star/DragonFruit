// Keep local fork builds in Simplified Chinese unless a saved in-app choice
// explicitly selects another language.
process.env.NEXT_PUBLIC_DF_LOCALE = "zh-CN";
await import("./tauri-build.mjs");
