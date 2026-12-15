from dash import Input, Output, callback, html

import dash_mui as mui

title = "Button"

COLORS = ["primary", "secondary", "success", "error", "info", "warning"]

stories = {
    "variants": [
        mui.Button("Text", variant="text"),
        mui.Button("Contained", variant="contained"),
        mui.Button("Outlined", variant="outlined"),
    ],
    "colors": [mui.Button(color, variant="contained", color=color) for color in COLORS],
    "sizes": [
        mui.Button(size, variant="contained", size=size)
        for size in ["small", "medium", "large"]
    ],
    "disabled": [
        mui.Button("Text", variant="text", disabled=True),
        mui.Button("Contained", variant="contained", disabled=True),
        mui.Button("Outlined", variant="outlined", disabled=True),
    ],
    "icons": [
        mui.Button("Start", variant="contained", startIcon=html.Span("+")),
        mui.Button("End", variant="outlined", endIcon=html.Span(">")),
    ],
    "loading": [
        mui.Button("Saving", variant="contained", loading=True),
        mui.Button(
            "Saving",
            variant="outlined",
            loading=True,
            loadingPosition="start",
            startIcon=html.Span("+"),
        ),
    ],
    "full-width": mui.Button("Full width", variant="contained", fullWidth=True),
    "sx": mui.Button(
        "Styled with sx",
        variant="contained",
        sx={"borderRadius": 8, "textTransform": "none", "px": 4},
    ),
    "link": mui.Button(
        "Open MUI docs",
        id="button-link",
        variant="outlined",
        href="https://mui.com/",
        target="_blank",
    ),
    "click-counter": [
        mui.Button("Click me", id="button-counter", variant="contained"),
        mui.Button("Disabled", id="button-counter-disabled", disabled=True),
        html.Span(id="button-counter-output"),
    ],
}


@callback(
    Output("button-counter-output", "children"),
    Input("button-counter", "n_clicks"),
    Input("button-counter-disabled", "n_clicks"),
)
def _count(n_clicks, n_clicks_disabled):
    # As with dash.html.Button, n_clicks is None until the first click.
    return f"Clicked {n_clicks or 0} times (disabled: {n_clicks_disabled or 0})"
