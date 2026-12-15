import React from 'react';
import PropTypes from 'prop-types';
import MUIButton from '@mui/material/Button';

/**
 * A Material UI Button.
 *
 * Use `n_clicks` as a callback `Input` to react to clicks.
 * See https://mui.com/material-ui/react-button/ for the visual options.
 */
const Button = ({id, setProps, n_clicks = 0, children, ...muiProps}) => {
    return (
        <MUIButton
            id={id}
            {...muiProps}
            onClick={() => setProps({n_clicks: n_clicks + 1})}
        >
            {children}
        </MUIButton>
    );
};

/* MUI props not exposed: `component`, `focusVisibleClassName`, `type`. */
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
     * Element placed after the children.
     */
    endIcon: PropTypes.node,

    /**
     * If `true`, the button takes up the full width of its container.
     */
    fullWidth: PropTypes.bool,

    /**
     * The URL to link to when the button is clicked.
     * If defined, an `a` element is used as the root node.
     */
    href: PropTypes.string,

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
     * The size of the button.
     */
    size: PropTypes.oneOf(['small', 'medium', 'large']),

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
    sx: PropTypes.object,

    /**
     * Where to open the link when `href` is set, e.g. `_blank`.
     */
    target: PropTypes.string,

    /**
     * The variant to use.
     */
    variant: PropTypes.oneOf(['text', 'outlined', 'contained']),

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
