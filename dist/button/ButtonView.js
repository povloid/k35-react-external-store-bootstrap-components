"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ButtonWithState = exports.Button = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const Button = ({ onClick, type, size, active, disabled, children, }) => ((0, jsx_runtime_1.jsx)("button", { type: "button", className: `btn btn-${type || "secondary"}` + (size ? ` btn-${size || ""}` : "") + (active ? "active" : ""), disabled: disabled, onClick: (e) => {
        e.stopPropagation();
        if (onClick)
            onClick();
    }, children: children }));
exports.Button = Button;
const ButtonWithState = (props) => {
    const { disabled } = (0, react_external_store_1.useCursor)(props.cursor);
    return ((0, jsx_runtime_1.jsx)(exports.Button, { ...props, disabled: disabled }));
};
exports.ButtonWithState = ButtonWithState;
//# sourceMappingURL=ButtonView.js.map