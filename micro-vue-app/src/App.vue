<template>
  <div id="app" class="vue-app">
    <div class="app-header">
      <h1>💚 Vue子应用</h1>
      <p>这是一个基于Vue 2.x的子应用示例</p>
    </div>
    
    <div class="app-content">
      <el-card class="card" shadow="hover">
        <div slot="header">
          <h2>本地状态管理</h2>
        </div>
        <div class="counter">
          <p>计数器: <span class="count">{{ count }}</span></p>
          <el-button type="primary" @click="handleIncrement">点击增加</el-button>
        </div>
      </el-card>

      <el-card class="card" shadow="hover">
        <div slot="header">
          <h2>全局状态通信</h2>
        </div>
        <div class="global-state">
          <p>当前全局状态:</p>
          <pre>{{ formattedGlobalState }}</pre>
          <el-button type="success" @click="handleUpdateGlobalState">更新全局状态</el-button>
        </div>
      </el-card>

      <el-card class="card" shadow="hover">
        <div slot="header">
          <h2>功能特性</h2>
        </div>
        <ul class="feature-list">
          <li>✅ 独立运行和集成运行</li>
          <li>✅ 样式隔离</li>
          <li>✅ 全局状态共享</li>
          <li>✅ 生命周期管理</li>
          <li>✅ 动态加载</li>
          <li>✅ Element UI组件库</li>
        </ul>
      </el-card>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      count: 0,
      globalState: null,
    };
  },
  computed: {
    formattedGlobalState() {
      return JSON.stringify(this.globalState, null, 2);
    },
  },
  mounted() {
    // 监听全局状态变化
    if (window.__POWERED_BY_QIANKUN__) {
      const { onGlobalStateChange, getGlobalState } = window.__QIANKUN_DEVELOPMENT__ || {};
      if (onGlobalStateChange) {
        onGlobalStateChange((value) => {
          this.globalState = value;
        }, true);
      }
      if (getGlobalState) {
        this.globalState = getGlobalState();
      }
    }
  },
  methods: {
    handleIncrement() {
      this.count += 1;
    },
    handleUpdateGlobalState() {
      if (window.__POWERED_BY_QIANKUN__) {
        const { setGlobalState } = window.__QIANKUN_DEVELOPMENT__ || {};
        if (setGlobalState) {
          setGlobalState({
            vueApp: {
              count: this.count + 1,
              timestamp: Date.now(),
            },
          });
        }
      }
    },
  },
};
</script>

<style>
#app {
  min-height: 100vh;
  background: linear-gradient(135deg, #42b983 0%, #35495e 100%);
  padding: 20px;
}

.app-header {
  text-align: center;
  color: white;
  margin-bottom: 30px;
}

.app-header h1 {
  font-size: 32px;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.app-header p {
  font-size: 16px;
  opacity: 0.9;
}

.app-content {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.card {
  background: white;
  border-radius: 10px;
}

.card h2 {
  color: #333;
  margin: 0;
  font-size: 20px;
  border-bottom: 2px solid #42b983;
  padding-bottom: 10px;
}

.counter {
  text-align: center;
}

.counter p {
  font-size: 18px;
  color: #666;
  margin-bottom: 15px;
}

.count {
  font-size: 32px;
  font-weight: bold;
  color: #42b983;
  display: inline-block;
  margin: 0 10px;
}

.global-state {
  font-size: 14px;
}

.global-state pre {
  background: #f5f5f5;
  padding: 15px;
  border-radius: 5px;
  overflow-x: auto;
  margin: 15px 0;
  border: 1px solid #e0e0e0;
  min-height: 100px;
}

.feature-list {
  list-style: none;
  padding: 0;
}

.feature-list li {
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
  font-size: 16px;
  color: #555;
}

.feature-list li:last-child {
  border-bottom: none;
}
</style>

