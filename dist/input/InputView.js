import { jsx as _jsx } from "react/jsx-runtime";
import { useCursor } from "@k35/react-external-store";
import { inputSetValue, inputValue } from "./InputAppState";
export var Input = function (props) {
    var cursor = props.cursor;
    var state = useCursor(cursor);
    var value = inputValue(state);
    var onChange = function (e) {
        cursor.update(function (state) { return inputSetValue(state, e.target.value); }).push();
        if (props.onChange)
            props.onChange();
    };
    var className = "form-control"
        + (props.size ? " form-control-".concat(props.size) : "")
        + (props.className ? " ".concat(props.className) : "");
    return (_jsx("input", { className: className, id: props.id, value: value, onChange: onChange, type: props.type, placeholder: props.placeholder, autoComplete: props.autoComplete, min: props.min, max: props.max, disabled: props.disabled }));
};
//# sourceMappingURL=InputView.js.map