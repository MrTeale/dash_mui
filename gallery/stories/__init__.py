"""Story discovery.

Every module in this package describes one component:

    title = "Button"                       # page heading
    stories = {"variants": [...], ...}     # story name -> Dash component(s)

Story names become screenshot file names, so they must be kebab-case.
Callbacks a story needs are declared in the module with `dash.callback`.
"""
import importlib
import pkgutil
import re

_NAME = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")


def load_stories():
    """Return {slug: module} for every story module, sorted by slug."""
    modules = {}
    for info in sorted(pkgutil.iter_modules(__path__), key=lambda i: i.name):
        module = importlib.import_module(f"{__name__}.{info.name}")
        slug = info.name.replace("_", "-")
        if not getattr(module, "stories", None):
            raise ValueError(f"gallery/stories/{info.name}.py defines no stories")
        for name in module.stories:
            if not _NAME.match(name):
                raise ValueError(
                    f"Story name {name!r} in {info.name}.py must be kebab-case"
                )
        if not hasattr(module, "title"):
            module.title = info.name.replace("_", " ").title()
        modules[slug] = module
    return modules
