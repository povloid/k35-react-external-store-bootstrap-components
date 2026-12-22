import { jsx as _jsx } from "react/jsx-runtime";
import { useCursor } from "@k35/react-external-store";
export var InputDate = function (props) {
    var cursor = props.cursor;
    var value = useCursor(cursor);
    var onChange = function (e) {
        return cursor.update(function () { return e.target.value; }).push();
    };
    var className = "form-control"
        + (props.size ? " form-control-".concat(props.size) : "")
        + (props.className ? " ".concat(props.className) : "");
    return (_jsx("input", { className: className, id: props.id, value: value, onChange: onChange, type: "date", placeholder: props.placeholder, disabled: props.disabled }));
};
//# sourceMappingURL=InputDateView.js.map