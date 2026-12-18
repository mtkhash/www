// @ts-check
import { defineConfig } from "astro/config";

// カスタムドメイン（www サブドメイン）で公開するので base は付けない
export default defineConfig({
  site: "https://www.mtkhash.com",
});
