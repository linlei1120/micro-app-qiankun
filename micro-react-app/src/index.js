import './public-path';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

let root = null;

/**
 * 渲染函数
 * @param {Object} props - qiankun传入的属性
 */
function render(props = {}) {
  const { container } = props;
  const dom = container ? container.querySelector('#root') : document.querySelector('#root');
  root = ReactDOM.createRoot(dom);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

// 独立运行时的渲染
if (!window.__POWERED_BY_QIANKUN__) {
  render({});
}

/**
 * 全局状态测试
 */
function storeTest(props) {
  // 将props挂载到window，方便组件访问
  window.__QIANKUN_DEVELOPMENT__ = props;
  
  props.onGlobalStateChange &&
    props.onGlobalStateChange(
      (value, prev) => {
        console.log('[React子应用] 全局状态变化:', value, prev);
      },
      true
    );
  props.setGlobalState &&
    props.setGlobalState({
      reactApp: {
        name: 'React子应用',
        timestamp: Date.now(),
      },
    });
}

/**
 * bootstrap 只会在子应用初始化的时候调用一次，之后子应用的重新进入将直接调用 mount 钩子
 */
export async function bootstrap() {
  console.log('[React子应用] React应用启动中...');
}

/**
 * 子应用每次进入都会调用 mount 方法，通常我们在这里触发应用的渲染方法
 */
export async function mount(props) {
  console.log('[React子应用] 挂载中...', props);
  storeTest(props);
  render(props);
}

/**
 * 子应用每次切出/卸载会调用的方法，通常在这里我们会卸载子应用的应用实例
 */
export async function unmount(props) {
  console.log('[React子应用] 卸载中...', props);
  if (root) {
    root.unmount();
    root = null;
  }
}

