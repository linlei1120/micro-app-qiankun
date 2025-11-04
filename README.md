# Qiankun 微前端完整案例

这是一个基于 [Qiankun](https://github.com/umijs/qiankun) 框架构建的完整微前端案例，包含主应用和两个子应用（React 和 Vue）。

## 📋 目录结构

```
.
├── main-app/              # 主应用（基座）
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js      # 主应用入口，注册和启动子应用
│   │   └── index.css
│   ├── package.json
│   ├── webpack.config.js
│   └── .babelrc
│
├── micro-react-app/       # React 子应用
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js      # 子应用入口，导出生命周期函数
│   │   ├── App.js        # React 主组件
│   │   ├── App.css
│   │   └── public-path.js
│   ├── package.json
│   └── config-overrides.js
│
├── micro-vue-app/         # Vue 子应用
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── main.js       # 子应用入口，导出生命周期函数
│   │   ├── App.vue       # Vue 主组件
│   │   ├── router/       # 路由配置
│   │   ├── store/        # Vuex 状态管理
│   │   └── public-path.js
│   ├── package.json
│   └── vue.config.js
│
├── package.json           # 根目录统一管理脚本
└── README.md             # 本文档
```

## 🚀 快速开始

### 前置要求

- Node.js >= 14.x
- npm >= 6.x 或 yarn >= 1.x

### 安装依赖

#### 方式一：一键安装所有依赖（推荐）

```bash
npm run install:all
```

#### 方式二：分别安装

```bash
# 安装主应用依赖
cd main-app
npm install

# 安装React子应用依赖
cd ../micro-react-app
npm install

# 安装Vue子应用依赖
cd ../micro-vue-app
npm install
```

### 启动项目

#### 方式一：同时启动所有应用（推荐）

```bash
npm run start:all
```

> **注意**：此命令需要安装 `concurrently`，如果没有安装，请先执行 `npm install`

#### 方式二：分别启动（需要打开3个终端窗口）

**终端1 - 启动主应用：**
```bash
npm run start:main
# 或
cd main-app && npm start
```
主应用运行在：http://localhost:8080

**终端2 - 启动React子应用：**
```bash
npm run start:react
# 或
cd micro-react-app && npm start
```
React子应用运行在：http://localhost:3001

**终端3 - 启动Vue子应用：**
```bash
npm run start:vue
# 或
cd micro-vue-app && npm start
```
Vue子应用运行在：http://localhost:3002

### 访问应用

启动完成后，在浏览器中访问：**http://localhost:8080**

- 点击左侧导航栏可以切换不同的子应用
- 每个子应用都可以独立运行和集成运行

## 📚 核心概念

### 1. 主应用（Main App）

主应用是微前端的基座，负责：
- 注册子应用
- 管理子应用的生命周期
- 提供全局状态管理
- 路由分发和导航

**关键文件：** `main-app/src/index.js`

```javascript
import { registerMicroApps, start, initGlobalState } from 'qiankun';

// 注册子应用
registerMicroApps([...]);

// 初始化全局状态
const { onGlobalStateChange, setGlobalState } = initGlobalState({...});

// 启动qiankun
start();
```

### 2. 子应用（Micro Apps）

子应用需要：
- 导出生命周期函数（bootstrap、mount、unmount）
- 支持独立运行和集成运行
- 配置 webpack 输出为 UMD 格式
- 设置运行时 publicPath

**关键文件：** `micro-react-app/src/index.js` 或 `micro-vue-app/src/main.js`

```javascript
export async function bootstrap() {
  // 初始化
}

export async function mount(props) {
  // 挂载
  render(props);
}

export async function unmount(props) {
  // 卸载
}
```

### 3. 生命周期

Qiankun 提供了完整的生命周期管理：

- **beforeLoad**：子应用加载前
- **beforeMount**：子应用挂载前
- **afterMount**：子应用挂载后
- **beforeUnmount**：子应用卸载前
- **afterUnmount**：子应用卸载后

### 4. 全局状态管理

主应用和子应用之间可以通过 `initGlobalState` 进行状态共享：

```javascript
// 主应用
const { onGlobalStateChange, setGlobalState } = initGlobalState({
  user: '主应用用户',
});

// 子应用
props.onGlobalStateChange((value, prev) => {
  console.log('状态变化:', value, prev);
});

props.setGlobalState({
  newData: '新数据',
});
```

## 🔧 配置说明

### 主应用配置

#### webpack.config.js

主应用使用标准的 webpack 配置，需要：
- 配置 CORS 支持（子应用需要跨域访问）
- 配置 historyApiFallback（支持前端路由）

#### 子应用注册

```javascript
registerMicroApps([
  {
    name: 'react-app',              // 子应用名称（唯一）
    entry: '//localhost:3001',      // 子应用入口地址
    container: '#subapp-container', // 挂载容器
    activeRule: '/react',           // 激活路由规则
    loader: render,                 // 加载状态处理
    props: {                        // 传递给子应用的数据
      onGlobalStateChange,
      setGlobalState,
    },
  },
]);
```

### React 子应用配置

#### config-overrides.js

使用 `react-app-rewired` 覆盖 Create React App 的配置：

```javascript
module.exports = {
  webpack: (config) => {
    config.output.library = `${name}-[name]`;
    config.output.libraryTarget = 'umd';
    config.output.chunkLoadingGlobal = `webpackJsonp_${name}`;
    return config;
  },
  devServer: (configFunction) => {
    return function (proxy, allowedHost) {
      const config = configFunction(proxy, allowedHost);
      config.headers = {
        'Access-Control-Allow-Origin': '*',
      };
      config.port = 3001;
      return config;
    };
  },
};
```

#### public-path.js

动态设置 webpack publicPath：

```javascript
if (window.__POWERED_BY_QIANKUN__) {
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}
```

### Vue 子应用配置

#### vue.config.js

```javascript
module.exports = {
  devServer: {
    port: 3002,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
  configureWebpack: {
    output: {
      library: `${name}-[name]`,
      libraryTarget: 'umd',
      jsonpFunction: `webpackJsonp_${name}`,
    },
  },
};
```

## 🎯 功能特性

### ✅ 已实现的功能

1. **多框架支持**
   - React 子应用
   - Vue 子应用

2. **样式隔离**
   - 开启 strictStyleIsolation 严格样式隔离

3. **全局状态共享**
   - 主应用和子应用之间的状态通信

4. **生命周期管理**
   - 完整的生命周期钩子

5. **独立运行**
   - 每个子应用都可以独立运行和调试

6. **动态加载**
   - 按需加载子应用资源

### 🚀 扩展功能建议

1. **路由管理**
   - 使用 Vue Router 或 React Router 进行路由管理
   - 主应用和子应用路由统一管理

2. **通信机制**
   - 使用 EventBus 进行应用间通信
   - 使用 SharedWorker 进行跨标签页通信

3. **权限管理**
   - 子应用级别的权限控制
   - 路由级别的权限控制

4. **性能优化**
   - 子应用预加载
   - 资源缓存策略

5. **错误处理**
   - 全局错误捕获
   - 子应用加载失败处理

## 🐛 常见问题

### 1. 子应用无法加载

**问题**：控制台报错 "Failed to fetch"

**解决方案**：
- 检查子应用是否正常启动
- 检查子应用的端口是否正确
- 检查 CORS 配置是否正确

### 2. 样式冲突

**问题**：子应用样式影响主应用或其他子应用

**解决方案**：
- 在 `start()` 中开启 `strictStyleIsolation: true`
- 使用 CSS Modules 或 styled-components

### 3. 路由问题

**问题**：刷新页面后路由丢失

**解决方案**：
- 配置 webpack devServer 的 `historyApiFallback: true`
- 配置子应用的 base 路径

### 4. 全局状态无法访问

**问题**：子应用无法获取全局状态

**解决方案**：
- 确保在 `registerMicroApps` 中通过 `props` 传递状态管理函数
- 确保子应用正确接收和使用 props

## 📖 更多资源

- [Qiankun 官方文档](https://qiankun.umijs.org/)
- [Qiankun GitHub](https://github.com/umijs/qiankun)
- [微前端实践指南](https://micro-frontends.org/)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 👨‍💻 作者

资深前端工程师

---

**提示**：如果遇到问题，请先查看控制台错误信息，并参考 [Qiankun 官方文档](https://qiankun.umijs.org/zh/guide) 进行排查。

