# React + TypeScript + Vite 项目模板

本项目基于 React、TypeScript 与 Vite，提供开箱即用的前端开发环境，内置 HMR 热更新、路由、状态管理与代码规范工具，适合快速搭建中小型前端应用与最佳实践示例。

## 快速开始

```bash
# 安装依赖（建议使用 pnpm）
pnpm install

# 本地启动开发服务器（默认端口 5173）
pnpm dev

# 生产构建
pnpm build

# 本地预览生产构建
yarn preview  # 或 pnpm preview
```

## 可用脚本（package.json scripts）

- `pnpm dev`: 启动开发服务器（HMR 热更新）
- `pnpm build`: 生产构建，输出至 `dist/`
- `pnpm preview`: 预览生产构建
- `pnpm lint`: 运行 ESLint 检查
- `pnpm lint:prettier`: 运行 Prettier 全量格式化
- `pnpm lint:eslint`: 仅对 TS/TSX 运行 ESLint 并修复
- `pnpm lint:stylelint`: 对样式文件运行 Stylelint 并修复
- 文档相关：
  - `pnpm docs:dev`: 启动 VitePress 文档站点（开发模式）
  - `pnpm docs:build`: 构建文档站点（产物输出到 `.vitepress/dist`）
  - `pnpm docs:preview`: 预览已构建的文档站点

## 技术栈与特性

- 构建与开发：Vite 7
- 语言：TypeScript 5
- 框架：React 19 / React DOM
- 路由：React Router DOM 7
- 状态管理：Zustand 5（示例 `src/store/setting.ts`）
- 原子化样式：UnoCSS（可选）
- 代码规范：ESLint、Prettier、Stylelint、lint-staged、Husky（Git Hooks）
- 文档：VitePress（`docs/`）

## 目录结构（简版）

```text
├── docs/                    # 文档（VitePress）
├── public/                  # 静态资源
├── src/
│   ├── assets/              # 前端静态资源
│   ├── router/              # 路由配置
│   ├── store/               # Zustand 状态
│   ├── views/               # 页面组件
│   ├── App.tsx
│   └── main.tsx
├── .husky/                  # Git hooks（pre-commit、commit-msg 等）
├── eslint.config.js | .eslintrc.js
├── .stylelintrc.cjs
├── .prettierrc
├── tsconfig.*.json
├── vite.config.ts
└── package.json
```

## 代码规范

- 提交规范：Husky + lint-staged 在提交前自动执行 ESLint/Prettier/Stylelint
- Commit Message 校验：Commitlint（`commitlint.config.ts`）
- 推荐编辑器：VS Code，并安装相关扩展（ESLint、Prettier、EditorConfig 等）

### ESLint（启用类型感知规则示例）

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // 参考：根据项目需要选择 Type-Checked 规则集
      tseslint.configs.recommendedTypeChecked,
      // 或更严格：tseslint.configs.strictTypeChecked,
      // 可选：风格化规则
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

### React 相关规则（可选）

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x';
import reactDom from 'eslint-plugin-react-dom';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // React 规则
      reactX.configs['recommended-typescript'],
      // React DOM 规则
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

## 常见问题（FAQ）

- Husky 钩子在 Windows 上报错 `cannot spawn .husky/commit-msg`：
  - 请确保 `.husky/commit-msg` 内容为：`npx --no-install commitlint --edit $1`
  - 运行 `pnpm husky install` 重新安装钩子
  - 确保已安装 Git Bash，并将其 `C:\Program Files\Git\bin` 加入 PATH，保证 `sh` 可用

- 别名 `@/` 未生效：在 `tsconfig.app.json` 中设置
  ```json
  {
    "compilerOptions": {
      "baseUrl": ".",
      "paths": { "@/*": ["src/*"] }
    }
  }
  ```

## 许可证

本项目为模板示例，可自由用于学习与商业项目。请根据实际业务补充 LICENSE 信息。
