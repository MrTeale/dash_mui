module.exports = {
    presets: [
        ['@babel/preset-env', {targets: 'defaults'}],
        // Classic runtime: JSX compiles to React.createElement, which resolves
        // to the React global that dash-renderer provides.
        ['@babel/preset-react', {runtime: 'classic'}],
    ],
};
