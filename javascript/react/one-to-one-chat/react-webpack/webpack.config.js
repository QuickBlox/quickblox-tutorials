const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
  mode: 'development',
  entry: './src/index.tsx',
  output: {
    filename: '[name].js',
    path: path.resolve(__dirname, 'dist'),
    publicPath: '/',
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
    modules: [path.resolve(__dirname, 'node_modules'), 'node_modules'],
    alias: {
      // QuickBlox SDK declares NativeScript/Node XMPP clients as dependencies
      // but only requires them on those platforms. In the browser they are
      // dead-branched after Utils.getEnv() — webpack still tries to resolve
      // them at build time. Mark them as ignored.
      'nativescript-xmpp-client': false,
      'node-xmpp-client': false,
    },
    // Node-builtin polyfills for the browser. The SDK references fs/os in
    // dead branches; webpack 5 needs explicit fallbacks (or `false` to omit).
    fallback: {
      fs: false,
      os: false,
    },
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        use: {
          loader: 'ts-loader',
          options: { transpileOnly: true },
        },
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  plugins: [new HtmlWebpackPlugin({ template: './public/index.html' })],
  watchOptions: { poll: 1000 },
  devServer: {
    historyApiFallback: true,
    hot: true,
    open: false,
    port: 3008,
    static: {
      directory: path.join(__dirname, 'public'),
      watch: { usePolling: true, interval: 1000 },
    },
  },
}
