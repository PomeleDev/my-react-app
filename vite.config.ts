import React from "@vitejs/plugin-react";
import UnoCSS from "unocss/vite";
import { defineConfig } from "vite";
// import { createSvgIconsPlugin } from "vite-plugin-svg-icons"; // 需要安装 pnpm add vite-plugin-svg-icons -D
import path from "path"; // 如果编辑器提示 path 模块找不到，则可以安装一下 @types/node -> pnpm i @types/node -D

function resolve(dir: string) {
  return path.join(__dirname, ".", dir);
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [UnoCSS(), React()],
  // 配置别名
  resolve: {
    alias: {
      "@": resolve("src"), // 设置 `@` 指向 `src` 目录
    },
  },
});
