const path = require('node:path');
const CopyPlugin = require('copy-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const DefinePlugin = require('webpack').DefinePlugin;

const version = process.env.NODE_ENV === 'development' ? 'DEV' : process.env.npm_package_version;
const urlPrefix = process.env.URL_PREFIX || '';

module.exports = {
    entry: './src/index.ts',
    output: {
        filename: 'app.js',
        path: path.resolve(__dirname, 'dist'),
        publicPath: urlPrefix,
        clean: true,
    },
    devtool: process.env.NODE_ENV === 'development' ? 'inline-source-map' : false,
    module: {
        rules: [
            {
                test: /\.ts$/,
                use: 'ts-loader',
                exclude: /node_modules/,
            },
        ],
    },
    resolve: {
        extensions: ['.ts', '.js'],
    },
    plugins: [
        new HtmlWebpackPlugin({
            title: 'Coords',
            filename: 'background.html',
        }),
        new DefinePlugin({
            URL_PREFIX: JSON.stringify(urlPrefix),
            VERSION: JSON.stringify(version),
        }),
        new CopyPlugin({
            patterns: [
                {
                    from: 'static',
                    globOptions: {
                        ignore: ['**/manifest.json'],
                    },
                },
                {
                    from: 'static/manifest.json',
                    transform: (content) => {
                        const manifest = JSON.parse(content.toString());
                        manifest.version = version;
                        manifest.background_url = urlPrefix + manifest.background_url;
                        manifest.icon = urlPrefix + manifest.icon;
                        return JSON.stringify(manifest, null, 4);
                    },
                },
            ],
        }),
    ],
    devServer: {
        headers: {
            'Access-Control-Allow-Origin': '*',
        },
    },
};
