"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SwitchWithText = exports.Switch = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const SwitchAppState_1 = require("./SwitchAppState");
const Switch = ({ id, cursor, disabled, children }) => {
    const state = (0, react_external_store_1.useCursor)(cursor);
    return ((0, jsx_runtime_1.jsxs)("div", { className: "form-check form-switch", children: [(0, jsx_runtime_1.jsx)("input", { id: id, className: "form-check-input", type: "checkbox", checked: (0, SwitchAppState_1.switchIsChecked)(state), disabled: disabled, onChange: () => cursor.update(SwitchAppState_1.switchToggele).push() }), children] }));
};
exports.Switch = Switch;
const SwitchWithText = (props) => {
    const state = (0, react_external_store_1.useCursor)(props.cursor);
    const checked = (0, SwitchAppState_1.switchIsChecked)(state);
    return ((0, jsx_runtime_1.jsx)(exports.Switch, { id: props.id, cursor: props.cursor, disabled: props.disabled, children: (0, jsx_runtime_1.jsx)("label", { className: "form-check-label", htmlFor: props.id, children: (checked ? (props.yes || "да") : (props.no || "нет")) }) }));
};
exports.SwitchWithText = SwitchWithText;
//# sourceMappingURL=SwitchView.js.map