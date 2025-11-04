import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [globalState, setGlobalState] = useState(null);

  useEffect(() => {
    // 监听全局状态变化
    if (window.__POWERED_BY_QIANKUN__) {
      const { onGlobalStateChange, getGlobalState } = window.__QIANKUN_DEVELOPMENT__ || {};
      if (onGlobalStateChange) {
        onGlobalStateChange((value) => {
          setGlobalState(value);
        }, true);
      }
      if (getGlobalState) {
        setGlobalState(getGlobalState());
      }
    }
  }, []);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleUpdateGlobalState = () => {
    if (window.__POWERED_BY_QIANKUN__) {
      const { setGlobalState } = window.__QIANKUN_DEVELOPMENT__ || {};
      if (setGlobalState) {
        setGlobalState({
          reactApp: {
            count: count + 1,
            timestamp: Date.now(),
          },
        });
      }
    }
  };

  return (
    <div className="react-app">
      <div className="app-header">
        <h1>⚛️ React子应用</h1>
        <p>这是一个基于React的子应用示例</p>
      </div>
      
      <div className="app-content">
        <div className="card">
          <h2>本地状态管理</h2>
          <div className="counter">
            <p>计数器: <span className="count">{count}</span></p>
            <button onClick={handleIncrement} className="btn-primary">
              点击增加
            </button>
          </div>
        </div>

        <div className="card">
          <h2>全局状态通信</h2>
          <div className="global-state">
            <p>当前全局状态:</p>
            <pre>{JSON.stringify(globalState, null, 2)}</pre>
            <button onClick={handleUpdateGlobalState} className="btn-secondary">
              更新全局状态
            </button>
          </div>
        </div>

        <div className="card">
          <h2>功能特性</h2>
          <ul className="feature-list">
            <li>✅ 独立运行和集成运行</li>
            <li>✅ 样式隔离</li>
            <li>✅ 全局状态共享</li>
            <li>✅ 生命周期管理</li>
            <li>✅ 动态加载</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;

