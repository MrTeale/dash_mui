const path = require('path');
const packagejson = require('./package.json');

const dashLibraryName = packagejson.name.replace(/-/g, '_');

module.exports = (env, argv) => {
    const mode = (argv && argv.mode) || 'production';
    const modeSuffix = mode === 'development' ? 'dev' : 'min';

    return {
        mode,
        entry: {main: './src/lib/index.js'},
        output: {
            path: path.resolve(__dirname, dashLibraryName),
            filename: `${dashLibraryName}.${modeSuffix}.js`,
            library: dashLibraryName,
            libraryTarget: 'window',
        },
        devtool: 'source-map',
        // React is provided by dash-renderer; never bundle a second copy.
        externals: {
            react: 'React',
            'react-dom': 'ReactDOM',
            'prop-types': 'PropTypes',
        },
        module: {
            rules: [
                {
                    test: /\.jsx?$/,
                    exclude: /node_modules/,
                    use: {loader: 'babel-loader'},
                },
            ],
        },
        performance: {hints: false},
    };
};
