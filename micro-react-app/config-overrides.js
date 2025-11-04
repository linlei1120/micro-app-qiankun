const { name } = require('./package.json');

module.exports = {
  webpack: (config) => {
    config.output.library = {
      name: `${name}-[name]`,
      type: 'umd',
    };
    config.output.chunkLoadingGlobal = `webpackJsonp_${name}`;
    config.output.globalObject = 'window';

    return config;
  },
  devServer: (configFunction) => {
    return function (proxy, allowedHost) {
      const config = configFunction(proxy, allowedHost);
      config.headers = {
        'Access-Control-Allow-Origin': '*',
      };
      // 确保端口设置为3001
      config.port = 3001;
      config.historyApiFallback = true;
      config.hot = true;
      config.open = false;
      // 允许所有主机访问
      config.allowedHosts = 'all';
      return config;
    };
  },
};

