import os

from .app import app

if __name__ == "__main__":
    # debug=True serves React's development build, so prop-type and unknown
    # attribute warnings reach the console where the tests can see them.
    # The dev tools UI and hot reload are off to keep screenshots stable.
    app.run(
        host="127.0.0.1",
        port=int(os.environ.get("GALLERY_PORT", "8050")),
        debug=True,
        use_reloader=False,
        dev_tools_ui=False,
        dev_tools_hot_reload=False,
    )
