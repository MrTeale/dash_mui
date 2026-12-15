import React from 'react';
import PropTypes from 'prop-types';
import MUIButton from '@mui/material/Button';

/* Same-origin links can be followed without reloading the page. */
const isInternal = (href) => {
    try {
        return new URL(href, window.location.href).origin === window.location.origin;
    } catch (e) {
        return false;
    }
};

/**
 * A Material UI Button.
 *
 * Accepts the props of MUI's Button and of `dash.html.Button`.
 * Use `n_clicks` as a callback `Input` to react to clicks.
 * See https://mui.com/material-ui/react-button/ for the visual options.
 */
const Button = ({
    id,
    setProps,
    n_clicks = 0,
    n_clicks_timestamp = -1, // pulled out so it never reaches the DOM
    disable_n_clicks = false,
    refresh = false,
    href,
    children,
    ...muiProps
}) => {
    // Same sanitising as dash.html.A: blocks `javascript:` and similar URLs.
    const cleanUrl = window.dash_clientside && window.dash_clientside.clean_url;
    const safeHref = href && cleanUrl ? cleanUrl(href) : href;

    const onClick = (event) => {
        if (!disable_n_clicks) {
            setProps({n_clicks: n_clicks + 1, n_clicks_timestamp: Date.now()});
        }

        // Follow internal links the way dcc.Link does: update the URL and let
        // dcc.Location / Dash Pages react, without reloading the page.
        const {target, download} = muiProps;
        const plainClick =
            event.button === 0 &&
            !event.metaKey &&
            !event.ctrlKey &&
            !event.shiftKey &&
            !event.altKey;
        if (
            safeHref &&
            !refresh &&
            plainClick &&
            !download &&
            (!target || target === '_self') &&
            isInternal(safeHref)
        ) {
            event.preventDefault();
            window.history.pushState({}, '', safeHref);
            window.dispatchEvent(new CustomEvent('_dashprivate_pushstate'));
            window.scrollTo(0, 0);
        }
    };

    return (
        <MUIButton
            id={id}
            href={safeHref}
            {...muiProps}
            // With disable_n_clicks and no link there is nothing to listen for.
            onClick={disable_n_clicks && !safeHref ? undefined : onClick}
        >
            {children}
        </MUIButton>
    );
};

/*
 * MUI props that cannot be expressed from Python (they take React components,
 * refs or functions) are not exposed: LinkComponent, action, touchRippleRef,
 * onFocusVisible, nativeButton, and the function form of `sx`.
 */
Button.propTypes = {
    /**
     * The ID of this component, used to identify dash components
     * in callbacks. The ID needs to be unique across all of the
     * components in an app.
     */
    id: PropTypes.string,

    /**
     * The content of the button.
     */
    children: PropTypes.node,

    /**
     * The number of times the button has been clicked.
     */
    n_clicks: PropTypes.number,

    /**
     * The last time the button was clicked, in milliseconds since 1970 (UTC).
     */
    n_clicks_timestamp: PropTypes.number,

    /**
     * When `true`, clicks are not reported through `n_clicks`.
     */
    disable_n_clicks: PropTypes.bool,

    /**
     * CSS class name(s) applied to the root element.
     */
    className: PropTypes.string,

    /**
     * Override or extend the styles applied to the component.
     * See [CSS API](https://mui.com/material-ui/api/button/#classes) for more details.
     */
    classes: PropTypes.object,

    /**
     * The color of the component. It supports both default and custom theme colors.
     */
    color: PropTypes.oneOfType([
        PropTypes.oneOf([
            'inherit',
            'primary',
            'secondary',
            'success',
            'error',
            'info',
            'warning',
        ]),
        PropTypes.string,
    ]),

    /**
     * If `true`, the ripple starts at the center of the button
     * rather than at the point of interaction.
     */
    centerRipple: PropTypes.bool,

    /**
     * The element used for the root node, e.g. `div` or `span`.
     * Defaults to `button`, or `a` when `href` is set.
     */
    component: PropTypes.string,

    /**
     * If `true`, the button is disabled.
     */
    disabled: PropTypes.bool,

    /**
     * If `true`, no elevation is used.
     */
    disableElevation: PropTypes.bool,

    /**
     * If `true`, the keyboard focus ripple is disabled.
     */
    disableFocusRipple: PropTypes.bool,

    /**
     * If `true`, the ripple effect is disabled.
     */
    disableRipple: PropTypes.bool,

    /**
     * If `true`, the touch ripple effect is disabled.
     */
    disableTouchRipple: PropTypes.bool,

    /**
     * Element placed after the children.
     */
    endIcon: PropTypes.node,

    /**
     * If `true`, the button shows a ripple while it has keyboard focus.
     */
    focusRipple: PropTypes.bool,

    /**
     * CSS class name(s) applied while the button has keyboard focus.
     */
    focusVisibleClassName: PropTypes.string,

    /**
     * If `true`, the button takes up the full width of its container.
     */
    fullWidth: PropTypes.bool,

    /**
     * The URL to link to when the button is clicked.
     * If defined, an `a` element is used as the root node.
     * Links within the app are followed without reloading the page,
     * like `dcc.Link`; see `refresh`.
     */
    href: PropTypes.string,

    /**
     * If `true`, following an internal `href` reloads the page.
     */
    refresh: PropTypes.bool,

    /**
     * The relationship of the linked URL when `href` is set, e.g. `noopener`.
     */
    rel: PropTypes.string,

    /**
     * When `href` is set, download the linked URL instead of navigating to it.
     * A string sets the suggested file name.
     */
    download: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),

    /**
     * If `true`, the loading indicator is shown and the button is disabled.
     */
    loading: PropTypes.bool,

    /**
     * Element shown while `loading` is `true`. Defaults to a circular spinner.
     */
    loadingIndicator: PropTypes.node,

    /**
     * Where the loading indicator sits. `start` and `end` only apply
     * when the matching `startIcon` or `endIcon` is set.
     */
    loadingPosition: PropTypes.oneOf(['center', 'start', 'end']),

    /**
     * The size of the button. Custom sizes can be defined in a theme.
     */
    size: PropTypes.oneOfType([
        PropTypes.oneOf(['small', 'medium', 'large']),
        PropTypes.string,
    ]),

    /**
     * Element placed before the children.
     */
    startIcon: PropTypes.node,

    /**
     * Inline CSS styles applied to the root element.
     */
    style: PropTypes.object,

    /**
     * The system prop that allows defining system overrides as well as additional CSS styles.
     * See https://mui.com/system/getting-started/the-sx-prop/.
     */
    sx: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),

    /**
     * Where to open the link when `href` is set, e.g. `_blank`.
     */
    target: PropTypes.string,

    /**
     * Props applied to the ripple element, e.g. `{"center": True}`.
     */
    TouchRippleProps: PropTypes.object,

    /**
     * The variant to use. Custom variants can be defined in a theme.
     */
    variant: PropTypes.oneOfType([
        PropTypes.oneOf(['text', 'outlined', 'contained']),
        PropTypes.string,
    ]),

    /**
     * The behavior of the button: `button`, `submit` or `reset`.
     */
    type: PropTypes.oneOf(['button', 'submit', 'reset']),

    /**
     * The name of the button, submitted with its `value` as part of a form.
     */
    name: PropTypes.string,

    /**
     * The value submitted with the button's `name` as part of a form.
     */
    value: PropTypes.string,

    /**
     * The id of the form the button belongs to.
     */
    form: PropTypes.string,

    /**
     * The URL that processes the form, overriding the form's `action`.
     */
    formAction: PropTypes.string,

    /**
     * How the form data is encoded, overriding the form's `encType`.
     */
    formEncType: PropTypes.string,

    /**
     * The HTTP method used to submit the form, overriding the form's `method`.
     */
    formMethod: PropTypes.string,

    /**
     * If `true`, the form is not validated when submitted.
     */
    formNoValidate: PropTypes.bool,

    /**
     * Where to display the form's response, overriding the form's `target`.
     */
    formTarget: PropTypes.string,

    /**
     * If `true`, the button has focus when the page loads.
     */
    autoFocus: PropTypes.bool,

    /**
     * Keyboard shortcut to activate or focus the button.
     */
    accessKey: PropTypes.string,

    /**
     * Whether the button's content is editable.
     */
    contentEditable: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),

    /**
     * The text direction: `ltr`, `rtl` or `auto`.
     */
    dir: PropTypes.string,

    /**
     * Whether the button can be dragged.
     */
    draggable: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),

    /**
     * If `true`, the button is not rendered visibly.
     */
    hidden: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),

    /**
     * The language of the button's content.
     */
    lang: PropTypes.string,

    /**
     * The ARIA role of the button.
     */
    role: PropTypes.string,

    /**
     * Whether the button's content is checked for spelling.
     */
    spellCheck: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),

    /**
     * Overrides the browser's default tab order.
     */
    tabIndex: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),

    /**
     * Text shown as a tooltip on hover.
     */
    title: PropTypes.string,

    /**
     * Wildcard `aria-*` attributes, e.g. `aria-label`.
     */
    'aria-*': PropTypes.string,

    /**
     * Wildcard `data-*` attributes.
     */
    'data-*': PropTypes.string,

    /**
     * Dash-assigned callback that should be called to report property changes
     * to Dash, to make them available for callbacks.
     */
    setProps: PropTypes.func,
};

export default Button;
