"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Textarea = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const TextareaAppState_1 = require("./TextareaAppState");
const Textarea = (props) => {
    const { cursor } = props;
    const state = (0, react_external_store_1.useCursor)(cursor);
    const value = (0, TextareaAppState_1.textareaValue)(state);
    const onChange = (e) => cursor.update((state) => (0, TextareaAppState_1.textareaSetValue)(state, e.target.value)).push();
    return ((0, jsx_runtime_1.jsx)("textarea", { className: "form-control", id: props.id, value: value, onChange: onChange, placeholder: props.placeholder }));
};
exports.Textarea = Textarea;
//# sourceMappingURL=TextareaView.js.map