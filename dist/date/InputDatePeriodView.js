import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCursor } from "@k35/react-external-store";
import { Fragment } from "react/jsx-runtime";
import { Button } from "../button/ButtonView";
import { IconMdi } from "../icon/IconMdiView";
import { InputDate } from "../input/InputDateView";
import { disableToDate, enableToDate } from "./InputDatePeriodAppState";
export var InputDatePeriod = function (_a) {
    var cursor = _a.cursor;
    var state = useCursor(cursor);
    return (_jsxs(Fragment, { children: [_jsx("label", { children: state.enableToDate ? "Дата начала:" : "Дата:" }), _jsxs("div", { className: "input-group mb-3", children: [_jsx(InputDate, { cursor: cursor.createCursorOn("fromDate") }), _jsx(Button, { type: "outline-secondary", onClick: function () { return cursor.update(enableToDate).push(); }, active: state.enableToDate, children: _jsx(IconMdi, { iname: "calendar-range" }) })] }), state.enableToDate &&
                _jsxs(Fragment, { children: [_jsx("label", { children: "\u0414\u0430\u0442\u0430 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F:" }), _jsxs("div", { className: "input-group mb-3", children: [_jsx(InputDate, { cursor: cursor.createCursorOn("toDate") }), _jsx(Button, { type: "outline-secondary", onClick: function () { return cursor.update(disableToDate).push(); }, children: _jsx(IconMdi, { iname: "close" }) })] })] })] }));
};
//# sourceMappingURL=InputDatePeriodView.js.map