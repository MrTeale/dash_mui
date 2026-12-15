"""Minimal example. For every component and variant run `python -m gallery`."""
import dash_mui
from dash import Dash, Input, Output, html

app = Dash(__name__)

app.layout = html.Div([
    dash_mui.Button("Hello World", id="button", variant="outlined"),
    html.Div(id="output"),
])


@app.callback(Output("output", "children"), Input("button", "n_clicks"))
def on_click(n_clicks):
    return f"Button clicked {n_clicks} times"


if __name__ == '__main__':
    app.run(debug=True)
