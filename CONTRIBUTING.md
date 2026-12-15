# Contributing

## Setup

```
npm install
python -m venv venv && . venv/bin/activate   # venv\Scripts\activate on Windows
pip install -r requirements.txt
npm run build
npx playwright install chromium
```

`npm run build` bundles the JavaScript and generates the Python classes into
`dash_mui/`. Re-run it after changing anything under `src/`.

## How the pieces fit

| Path | What it is |
|---|---|
| `src/lib/components/<category>/<Name>.react.js` | One file per component: a thin wrapper around the MUI component. |
| `gallery/stories/<name>.py` | The component's stories: named examples of every state worth protecting. |
| `tests/components/<name>.spec.js` | Behaviour tests for the component's Dash contract. |
| `tests/__screenshots__/<name>/<story>.png` | Visual baselines, one per story. Never edit by hand. |

The gallery (`npm run gallery`, then http://127.0.0.1:8050) is the demo app
and the fixture every test runs against.

## The tests

| Layer | Checks | You write |
|---|---|---|
| Smoke | Every gallery page renders with no console errors or warnings. | Nothing |
| Visual | Every story matches its baseline screenshot. | Nothing |
| Behaviour | Props reported with `setProps` and the callbacks they trigger. | A few tests per component |

Every test also fails if the browser console logs an error or warning, which
catches React prop-type failures and Dash-only props leaking onto DOM elements.

```
npm test                      # smoke + behaviour, runs anywhere, a few seconds
npm run test:visual           # everything, inside the pinned container (needs Docker)
npm run test:visual:update    # re-render the baselines
npm run test:report           # open the last report: expected / actual / diff
```

Keep it light: do not test MUI itself or re-assert appearance in a spec. If a
component has no Dash-specific behaviour, it needs no spec at all.

### Visual changes

Baselines are only rendered inside the Playwright container, because fonts
and anti-aliasing differ between machines. `npm test` therefore skips the
visual layer; CI always runs it.

When CI reports a visual difference, download the `playwright-report`
artifact to see it. If the change is intended, either:

- add the `update-snapshots` label to the pull request, and the baselines are
  re-rendered and committed to the branch; or
- run `npm run test:visual:update` locally and commit the result.

Then review the changed images in the pull request's diff like any other change.

Bumping `@playwright/test` changes the browser, so re-render the baselines in
the same pull request.

## Adding a component

```
npm run new-component -- IconButton inputs
```

This creates the component, its stories and its spec, and registers it in
`src/lib/index.js`. Then:

1. Fill in the component. Destructure every Dash-only prop (`setProps`,
   `n_clicks`, `value`, ...) so it is not spread onto the MUI component.
   Document each prop: the comments become the Python docstrings.
2. Match the real components as closely as possible. Expose every prop of the
   MUI component (including those it inherits, e.g. from `ButtonBase`) and
   every prop of the equivalent `dash.html` / `dcc` component, with the same
   names and behaviour. Leave out only what cannot be sent from Python: props
   that take React components, refs or functions. List those in a comment
   above `propTypes`. `Button.react.js` is the reference.
3. Give defaults as default parameters, not `defaultProps`. As with Dash's own
   components, a callback receives `None` for such a prop until it is first set.
4. Add a story for each visual state: variants, colors, sizes, disabled.
   A story that needs a callback declares it in the same module.
5. Write behaviour tests against those stories.
6. `npm run build && npm test`, then open a pull request and label it
   `update-snapshots` to create the baselines.

One component per commit.
