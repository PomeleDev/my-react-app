### 第一步 构建项目

```bash
# npm 6.x
npm create vite@latest my-react-app --template react-ts

# npm 7+（需要额外的双横线）
npm create vite@latest my-react-app -- --template react-ts

# yarn
yarn create vite my-react-app --template react-ts

# pnpm，推荐使用pnpm
pnpm create vite my-react-app --template react-ts
```

### 第二步 修改 Vite 配置文件 - `vite.config.ts`

**Vite 配置文件 `vite.config.ts` 位于根目录下，项目启动时会自动读取。**

**关于 Vite 更多配置项及用法，请查看 [Vite](https://cn.vitejs.dev/) 官网。**

```ts
import { defineConfig } from "vite";
import { createSvgIconsPlugin } from "vite-plugin-svg-icons";
import react from "@vitejs/plugin-react";
import path from "path"; // 如果编辑器提示 path 模块找不到，则可以安装一下 @types/node -> pnpm i @types/node -D

function resolve(dir: string) {
  return path.join(__dirname, ".", dir);
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 配置别名
  resolve: {
    alias: {
      "@": resolve("src"), // 设置 `@` 指向 `src` 目录
    },
  },
});
```

### 规范目录文件

```sh
├── publish/
└── src/
    ├── assets/                    // 静态资源目录
    ├── components/                // 公共组件目录
    ├── hooks/                     // hooks函数目录
    ├── plugins/                   // 插件目录
    ├── router/                    // 路由配置目录
    ├── store/                     // 状态管理目录
    ├── styles/                    // 通用 CSS 目录
    ├── utils/                     // 工具函数目录
    ├── views/                     // 页面组件目录
    ├── App.tsx
    ├── main.tsx
├── tests/                         // 单元测试目录
├── index.html
├── tsconfig.json                  // TypeScript 配置文件
├── vite.config.ts                 // Vite 配置文件
└── package.json
```

### 集成路由工具 React Router

**1. 安装支持 React 的路由工具 react-router-dom**

::: code-group

```bash [pnpm]
pnpm add react-router-dom
```

```bash [yarn]
yarn add react-router-dom
```

```bash [npm]
npm install react-router-dom
```

:::

**2. 创建 src/router/index.tsx 文件**

```sh
└── src/
     ├── router/
         ├── index.tsx  // 路由配置文件
```

```ts
import { RouteObject, useRoutes } from "react-router-dom";
import Home from "@/views/Home";

/**
 * 公共路由
 */
export const constantRoutes: RouteObject[] = [
  {
    path: "/",
    id: "Home",
    element: <Home />,
  },
];

// 创建一个可以被 React 应用程序使用的路由实例
const router = () => {
  const routes = useRoutes(constantRoutes);
  return routes;
};

export default router;
```

**根据本项目路由配置的实际情况，你需要在 src 下创建 views 目录，用来存储页面组件。**

**我们在 views 目录下创建 `home.tsx`。**

**3. 在 App.tsx 文件中挂载路由配置**

```ts
import { HashRouter } from "react-router-dom";
import Router from "./routers";

const App = () => {
  return (
    <HashRouter>
      <Router />
    </HashRouter>
  );
};

export default App;
```

### 集成状态管理工具 Zustand

**1. 用你喜欢的包管理器安装 zustand：**

::: code-group

```bash [pnpm]
pnpm install zustand
```

```bash [yarn]
yarn add zustand
```

```bash [npm]
npm install zustand
```

:::

**2. 创建 src/store/setting.ts 文件**

```sh
└── src/
    ├── store/
        ├── setting.ts
```

```ts
import { create } from "zustand";

/**
 * 系统设置store类型
 */
export interface settingsStoreType {
  isDark: boolean;
  setThemeDark: (value: boolean) => void;
}

export const useSettingStore = create<settingsStoreType>()((set) => ({
  isDark: false, // 深色模式 切换暗黑模式

  // 设置暗黑模式
  setThemeDark: (value: boolean) => set({ isDark: value }),
}));
```

### 集成 即时原子 CSS 引擎 UnoCSS

**本项目使用 即时原子 CSS 引擎 UnoCSS。**

**1. 安装**

::: code-group

```bash [pnpm]
pnpm add -D unocss
```

```bash [yarn]
yarn add -D unocss
```

```bash [npm]
npm install -D unocss
```

:::

**2. 安装插件**

```ts
// vite.config.ts
import React from "@vitejs/plugin-react";
import UnoCSS from "unocss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [UnoCSS(), React()],
});
```

**3. 创建 `uno.config.ts` 文件：**

```ts
// uno.config.ts
import { defineConfig } from "unocss";

export default defineConfig({
  // ...UnoCSS options
});
```

**4. 将 `virtual:uno.css` 添加到您的主入口文件：**

```tsx
// main.tsx
import "virtual:uno.css";
```
