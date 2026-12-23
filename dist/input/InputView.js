"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Input = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const InputAppState_1 = require("./InputAppState");
const Input = (props) => {
    const { cursor } = props;
    const state = (0, react_external_store_1.useCursor)(cursor);
    const value = (0, InputAppState_1.inputValue)(state);
    const onChange = (e) => {
        cursor.update((state) => (0, InputAppState_1.inputSetValue)(state, e.target.value)).push();
        if (props.onChange)
            props.onChange();
    };
    const className = "form-control"
        + (props.size ? ` form-control-${props.size}` : "")
        + (props.className ? ` ${props.className}` : "");
    return ((0, jsx_runtime_1.jsx)("input", { className: className, id: props.id, value: value, onChange: onChange, type: props.type, placeholder: props.placeholder, autoComplete: props.autoComplete, min: props.min, max: props.max, disabled: props.disabled }));
};
exports.Input = Input;
//# sourceMappingURL=InputView.js.map