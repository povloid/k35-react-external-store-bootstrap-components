"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InputDatePeriod = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const jsx_runtime_2 = require("react/jsx-runtime");
const ButtonView_1 = require("../button/ButtonView");
const IconMdiView_1 = require("../icon/IconMdiView");
const InputDateView_1 = require("../input/InputDateView");
const InputDatePeriodAppState_1 = require("./InputDatePeriodAppState");
const InputDatePeriod = ({ cursor }) => {
    const state = (0, react_external_store_1.useCursor)(cursor);
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_2.Fragment, { children: [(0, jsx_runtime_1.jsx)("label", { children: state.enableToDate ? "Дата начала:" : "Дата:" }), (0, jsx_runtime_1.jsxs)("div", { className: "input-group mb-3", children: [(0, jsx_runtime_1.jsx)(InputDateView_1.InputDate, { cursor: cursor.createCursorOn("fromDate") }), (0, jsx_runtime_1.jsx)(ButtonView_1.Button, { type: "outline-secondary", onClick: () => cursor.update(InputDatePeriodAppState_1.enableToDate).push(), active: state.enableToDate, children: (0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "calendar-range" }) })] }), state.enableToDate &&
                (0, jsx_runtime_1.jsxs)(jsx_runtime_2.Fragment, { children: [(0, jsx_runtime_1.jsx)("label", { children: "\u0414\u0430\u0442\u0430 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u044F:" }), (0, jsx_runtime_1.jsxs)("div", { className: "input-group mb-3", children: [(0, jsx_runtime_1.jsx)(InputDateView_1.InputDate, { cursor: cursor.createCursorOn("toDate") }), (0, jsx_runtime_1.jsx)(ButtonView_1.Button, { type: "outline-secondary", onClick: () => cursor.update(InputDatePeriodAppState_1.disableToDate).push(), children: (0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "close" }) })] })] })] }));
};
exports.InputDatePeriod = InputDatePeriod;
//# sourceMappingURL=InputDatePeriodView.js.map