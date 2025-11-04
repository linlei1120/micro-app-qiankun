import { registerMicroApps, start, initGlobalState, setDefaultMountApp } from 'qiankun';
import './index.css';

// 渲染函数
let app = null;

function render({ loading }) {
  if (!app) {
    app = document.getElementById('subapp-container');
  }
  
  if (loading) {
    app.innerHTML = '<div class="loading">正在加载子应用...</div>';
  }
}

// 初始化全局状态
const { onGlobalStateChange, setGlobalState } = initGlobalState({
  user: '主应用',
  theme: 'light',
});

// 监听全局状态变化
onGlobalStateChange((value, prev) => {
  console.log('[主应用] 全局状态变化:', value, prev);
  // 保存全局状态到window，方便子应用访问
  window.__GLOBAL_STATE__ = value;
}, true);

// 初始化全局状态
window.__GLOBAL_STATE__ = {
  user: {
    name: '主应用用户',
    role: 'admin',
  },
  theme: 'light',
};

// 设置全局状态
setGlobalState(window.__GLOBAL_STATE__);

// 注册子应用
registerMicroApps(
  [
    {
      name: 'react-app', // 子应用名称
      entry: '//localhost:3001', // 子应用入口地址
      container: '#subapp-container', // 子应用挂载的容器
      activeRule: '/react', // 子应用激活的路由规则
      loader: render, // 加载状态处理函数
      props: {
        // 传递给子应用的数据
        onGlobalStateChange,
        setGlobalState,
        getGlobalState: () => {
          return window.__GLOBAL_STATE__ || {};
        },
      },
      // 添加错误处理
      beforeLoad: [
        (app) => {
          console.log('[生命周期] React子应用加载前:', app.name);
        },
      ],
    },
    {
      name: 'vue-app',
      entry: '//localhost:3002',
      container: '#subapp-container',
      activeRule: '/vue',
      loader: render,
      props: {
        onGlobalStateChange,
        setGlobalState,
        getGlobalState: () => {
          return window.__GLOBAL_STATE__ || {};
        },
      },
      // 添加错误处理
      beforeLoad: [
        (app) => {
          console.log('[生命周期] Vue子应用加载前:', app.name);
        },
      ],
    },
  ],
  {
    // 全局生命周期钩子
    beforeLoad: [
      (app) => {
        console.log('[生命周期] 子应用加载前:', app.name);
        // 检查子应用是否可访问
        return fetch(app.entry, { method: 'HEAD', mode: 'no-cors' }).catch(() => {
          console.warn(`[警告] 子应用 ${app.name} 可能未启动，请确保运行在 ${app.entry}`);
          render({ loading: false });
          const container = document.getElementById('subapp-container');
          if (container) {
            container.innerHTML = `
              <div style="text-align: center; padding: 50px;">
                <h2 style="color: #ff4d4f; margin-bottom: 20px;">⚠️ 子应用未启动</h2>
                <p style="color: #666; margin-bottom: 10px;">无法连接到子应用: ${app.name}</p>
                <p style="color: #999; font-size: 14px; margin-bottom: 20px;">请确保子应用已启动</p>
                <div style="margin-top: 30px; padding: 20px; background: #f5f5f5; border-radius: 5px;">
                  <p style="color: #666; font-size: 14px; margin: 5px 0;"><strong>React子应用:</strong> http://localhost:3001</p>
                  <p style="color: #666; font-size: 14px; margin: 5px 0;"><strong>Vue子应用:</strong> http://localhost:3002</p>
                  <p style="color: #999; font-size: 12px; margin-top: 15px;">请在终端运行: npm run start:react 或 npm run start:vue</p>
                </div>
              </div>
            `;
          }
        });
      },
    ],
    beforeMount: [
      (app) => {
        console.log('[生命周期] 子应用挂载前:', app.name);
      },
    ],
    afterMount: [
      (app) => {
        console.log('[生命周期] 子应用挂载后:', app.name);
        // 更新导航栏激活状态
        updateActiveNav(app.activeRule);
      },
    ],
    beforeUnmount: [
      (app) => {
        console.log('[生命周期] 子应用卸载前:', app.name);
      },
    ],
    afterUnmount: [
      (app) => {
        console.log('[生命周期] 子应用卸载后:', app.name);
      },
    ],
  },
);

// 设置默认进入的子应用
setDefaultMountApp('/react');

// 启动 qiankun
start({
  sandbox: {
    strictStyleIsolation: true, // 开启样式隔离
  },
  prefetch: false, // 暂时关闭预加载，避免子应用未启动时的错误
});

// 导航栏点击处理
function updateActiveNav(activeRule) {
  const navItems = document.querySelectorAll('.main-sidebar li');
  navItems.forEach((item) => {
    const path = item.getAttribute('data-path');
    if (path === activeRule) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

// 监听导航栏点击
document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.main-sidebar li');
  navItems.forEach((item) => {
    item.addEventListener('click', () => {
      const path = item.getAttribute('data-path');
      if (path === '/') {
        // 首页逻辑
        document.getElementById('subapp-container').innerHTML = `
          <div style="text-align: center; padding: 50px;">
            <h1 style="color: #667eea; margin-bottom: 20px;">欢迎使用Qiankun微前端框架</h1>
            <p style="color: #666; font-size: 16px; line-height: 1.8;">
              这是一个基于Qiankun的微前端案例演示<br/>
              点击左侧菜单可以切换到不同的子应用
            </p>
            <div style="margin-top: 40px;">
              <div style="display: inline-block; padding: 15px 30px; background: #667eea; color: white; border-radius: 5px; cursor: pointer; margin: 0 10px;" onclick="window.history.pushState(null, '', '/react'); window.location.reload();">
                React子应用
              </div>
              <div style="display: inline-block; padding: 15px 30px; background: #42b983; color: white; border-radius: 5px; cursor: pointer; margin: 0 10px;" onclick="window.history.pushState(null, '', '/vue'); window.location.reload();">
                Vue子应用
              </div>
            </div>
          </div>
        `;
        updateActiveNav('/');
      } else {
        window.history.pushState(null, '', path);
        // 触发路由变化，让qiankun处理
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    });
  });
});

// 初始化渲染
render({ loading: false });

