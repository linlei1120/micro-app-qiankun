/**
 * 运行时动态设置 webpack publicPath
 * 当作为qiankun子应用运行时，使用主应用分配的publicPath
 */
if (window.__POWERED_BY_QIANKUN__) {
  // eslint-disable-next-line
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}

