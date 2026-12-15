# Dash MUI

[Material UI](https://mui.com/material-ui/) components for [Plotly Dash](https://dash.plotly.com/).

```python
import dash_mui as mui
from dash import Dash, Input, Output, html

app = Dash(__name__)
app.layout = html.Div([
    mui.Button("Hello World", id="button", variant="contained"),
    html.Div(id="output"),
])

@app.callback(Output("output", "children"), Input("button", "n_clicks"))
def on_click(n_clicks):
    return f"Button clicked {n_clicks or 0} times"

app.run(debug=True)
```

Run `python -m gallery` to browse every component and variant.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for setup, the test suite and how to add a component.

### Create a production build and publish:

1. Build your code:
    ```
    $ npm run build
    ```
2. Create a Python distribution
    ```
    $ python setup.py sdist bdist_wheel
    ```
    This will create source and wheel distribution in the generated the `dist/` folder.
    See [PyPA](https://packaging.python.org/guides/distributing-packages-using-setuptools/#packaging-your-project)
    for more information.

3. Test your tarball by copying it into a new environment and installing it locally:
    ```
    $ pip install dash_mui-0.0.1.tar.gz
    ```

4. If it works, then you can publish the component to NPM and PyPI:
    1. Publish on PyPI
        ```
        $ twine upload dist/*
        ```
    2. Cleanup the dist folder (optional)
        ```
        $ rm -rf dist
        ```
    3. Publish on NPM (Optional if chosen False in `publish_on_npm`)
        ```
        $ npm publish
        ```
        _Publishing your component to NPM will make the JavaScript bundles available on the unpkg CDN. By default, Dash serves the component library's CSS and JS locally, but if you choose to publish the package to NPM you can set `serve_locally` to `False` and you may see faster load times._

5. Share your component with the community! https://community.plotly.com/c/dash
    1. Publish this repository to GitHub
    2. Tag your GitHub repository with the plotly-dash tag so that it appears here: https://github.com/topics/plotly-dash
    3. Create a post in the Dash community forum: https://community.plotly.com/c/dash
