"""The component gallery.

One page per component, each page a list of named stories. It is the manual
demo (`python -m gallery`) and the single fixture every automated test runs
against. See CONTRIBUTING.md.
"""
import dash
from dash import Dash, dcc, html

from .stories import load_stories

app = Dash(__name__, use_pages=True, pages_folder="", title="dash_mui gallery")


def _story(name, content):
    return html.Section(
        [
            html.H2(name, className="story-name"),
            # Tests screenshot and query the canvas only, never the chrome.
            html.Div(content, className="story-canvas"),
        ],
        className="story",
        **{"data-story": name},
    )


def _component_page(module):
    return html.Main(
        [
            dcc.Link("← All components", href="/", className="back"),
            html.H1(module.title),
            *[_story(name, content) for name, content in module.stories.items()],
        ]
    )


_modules = load_stories()

for _slug, _module in _modules.items():
    dash.register_page(
        _slug,
        path=f"/{_slug}",
        title=f"{_module.title} · dash_mui",
        layout=_component_page(_module),
    )

dash.register_page(
    "index",
    path="/",
    layout=html.Main(
        [
            html.H1("dash_mui gallery"),
            html.Ul(
                [
                    html.Li(dcc.Link(module.title, href=f"/{slug}"))
                    for slug, module in _modules.items()
                ]
            ),
        ]
    ),
)

app.layout = dash.page_container
