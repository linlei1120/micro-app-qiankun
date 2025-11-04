# API 参考文档

## 主应用 API

### registerMicroApps

注册子应用。

```javascript
import { registerMicroApps } from 'qiankun';

registerMicroApps(
  [
    {
      name: 'react-app',              // 子应用名称（必填，唯一）
      entry: '//localhost:3001',      // 子应用入口（必填）
      container: '#subapp-container', // 挂载容器（必填）
      activeRule: '/react',           // 激活路由（必填）
      loader: (loading) => {},        // 加载状态处理（可选）
      props: {},                      // 传递给子应用的数据（可选）
    },
  ],
  {
    // 全局生命周期钩子（可选）
    beforeLoad: [],
    beforeMount: [],
    afterMount: [],
    beforeUnmount: [],
    afterUnmount: [],
  }
);
```

#### 参数说明

**apps（Array）**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| name | String | 是 | 子应用名称，必须唯一 |
| entry | String | 是 | 子应用入口地址 |
| container | String | 是 | 子应用挂载的DOM容器 |
| activeRule | String/Function | 是 | 激活路由规则 |
| loader | Function | 否 | 加载状态处理函数 |
| props | Object | 否 | 传递给子应用的数据 |

**lifeCycles（Object）**

| 参数 | 类型 | 说明 |
|------|------|------|
| beforeLoad | Array | 子应用加载前的钩子 |
| beforeMount | Array | 子应用挂载前的钩子 |
| afterMount | Array | 子应用挂载后的钩子 |
| beforeUnmount | Array | 子应用卸载前的钩子 |
| afterUnmount | Array | 子应用卸载后的钩子 |

### start

启动 qiankun。

```javascript
import { start } from 'qiankun';

start({
  sandbox: {
    strictStyleIsolation: true,      // 严格样式隔离
    experimentalStyleIsolation: true, // 实验性样式隔离
  },
  prefetch: true,                    // 预加载
  singular: true,                    // 单例模式
  fetch: window.fetch,               // 自定义fetch
});
```

#### 参数说明

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| sandbox | Object | - | 沙箱配置 |
| prefetch | Boolean | true | 是否预加载 |
| singular | Boolean | true | 是否单例模式 |
| fetch | Function | window.fetch | 自定义fetch |

### initGlobalState

初始化全局状态。

```javascript
import { initGlobalState } from 'qiankun';

const { onGlobalStateChange, setGlobalState, offGlobalStateChange } = initGlobalState({
  user: 'qiankun',
  theme: 'light',
});
```

#### 返回值

| 方法 | 类型 | 说明 |
|------|------|------|
| onGlobalStateChange | Function | 监听全局状态变化 |
| setGlobalState | Function | 设置全局状态 |
| offGlobalStateChange | Function | 取消监听全局状态变化 |

### setDefaultMountApp

设置默认进入的子应用。

```javascript
import { setDefaultMountApp } from 'qiankun';

setDefaultMountApp('/react');
```

### loadMicroApp

手动加载子应用（不推荐，使用 registerMicroApps 更简单）。

```javascript
import { loadMicroApp } from 'qiankun';

const microApp = loadMicroApp({
  name: 'react-app',
  entry: '//localhost:3001',
  container: '#subapp-container',
});

// 卸载
microApp.unmount();
```

## 子应用 API

### bootstrap

子应用初始化时调用（仅调用一次）。

```javascript
export async function bootstrap() {
  console.log('子应用初始化');
}
```

### mount

子应用挂载时调用（每次进入都会调用）。

```javascript
export async function mount(props) {
  console.log('子应用挂载', props);
  // props 包含：
  // - container: 挂载容器
  // - onGlobalStateChange: 全局状态变化监听
  // - setGlobalState: 设置全局状态
  // - getGlobalState: 获取全局状态
}
```

### unmount

子应用卸载时调用（每次离开都会调用）。

```javascript
export async function unmount(props) {
  console.log('子应用卸载', props);
}
```

## 全局状态 API

### onGlobalStateChange

监听全局状态变化。

```javascript
props.onGlobalStateChange((value, prev) => {
  console.log('状态变化:', value, prev);
}, true); // 第二个参数表示是否立即执行一次
```

### setGlobalState

设置全局状态。

```javascript
props.setGlobalState({
  newData: '新数据',
});
```

### getGlobalState

获取全局状态（需要主应用传递）。

```javascript
const state = props.getGlobalState();
console.log('当前状态:', state);
```

## 生命周期钩子

### beforeLoad

子应用加载前调用。

```javascript
beforeLoad: [
  (app) => {
    console.log('加载前:', app.name);
  },
]
```

### beforeMount

子应用挂载前调用。

```javascript
beforeMount: [
  (app) => {
    console.log('挂载前:', app.name);
  },
]
```

### afterMount

子应用挂载后调用。

```javascript
afterMount: [
  (app) => {
    console.log('挂载后:', app.name);
  },
]
```

### beforeUnmount

子应用卸载前调用。

```javascript
beforeUnmount: [
  (app) => {
    console.log('卸载前:', app.name);
  },
]
```

### afterUnmount

子应用卸载后调用。

```javascript
afterUnmount: [
  (app) => {
    console.log('卸载后:', app.name);
  },
]
```

## 环境变量

### __POWERED_BY_QIANKUN__

判断是否在 qiankun 环境中运行。

```javascript
if (window.__POWERED_BY_QIANKUN__) {
  // qiankun 环境
} else {
  // 独立运行环境
}
```

### __INJECTED_PUBLIC_PATH_BY_QIANKUN__

qiankun 注入的 publicPath。

```javascript
if (window.__POWERED_BY_QIANKUN__) {
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}
```

## 错误处理

### setErrorHandler

设置全局错误处理。

```javascript
import { setErrorHandler } from 'qiankun';

setErrorHandler((error) => {
  console.error('错误:', error);
});
```

