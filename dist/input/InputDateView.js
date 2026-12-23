"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InputDate = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const InputDate = (props) => {
    const { cursor } = props;
    const value = (0, react_external_store_1.useCursor)(cursor);
    const onChange = (e) => cursor.update(() => e.target.value).push();
    const className = "form-control"
        + (props.size ? ` form-control-${props.size}` : "")
        + (props.className ? ` ${props.className}` : "");
    return ((0, jsx_runtime_1.jsx)("input", { className: className, id: props.id, value: value, onChange: onChange, type: "date", placeholder: props.placeholder, disabled: props.disabled }));
};
exports.InputDate = InputDate;
//# sourceMappingURL=InputDateView.js.map