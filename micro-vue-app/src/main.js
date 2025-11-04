import './public-path';
import Vue from 'vue';
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import App from './App.vue';
import router from './router';
import store from './store';

Vue.config.productionTip = false;
Vue.use(ElementUI);

let routerInstance = null;
let instance = null;

/**
 * 渲染函数
 * @param {Object} props - qiankun传入的属性
 */
function render(props = {}) {
  const { container } = props;
  routerInstance = router;
  
  instance = new Vue({
    router: routerInstance,
    store,
    render: h => h(App),
  }).$mount(container ? container.querySelector('#app') : '#app');
}

// 独立运行时的渲染
if (!window.__POWERED_BY_QIANKUN__) {
  render();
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
        console.log('[Vue子应用] 全局状态变化:', value, prev);
      },
      true
    );
  props.setGlobalState &&
    props.setGlobalState({
      vueApp: {
        name: 'Vue子应用',
        timestamp: Date.now(),
      },
    });
}

/**
 * bootstrap 只会在子应用初始化的时候调用一次
 */
export async function bootstrap() {
  console.log('[Vue子应用] Vue应用启动中...');
}

/**
 * 子应用每次进入都会调用 mount 方法
 */
export async function mount(props) {
  console.log('[Vue子应用] 挂载中...', props);
  storeTest(props);
  render(props);
}

/**
 * 子应用每次切出/卸载会调用的方法
 */
export async function unmount() {
  if (instance) {
    instance.$destroy();
    instance.$el.innerHTML = '';
    instance = null;
    routerInstance = null;
  }
}

