"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InputPeriod = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const InputPeriodAppState_1 = require("./InputPeriodAppState");
const InputPeriod = ({ cursor, onChange }) => {
    const { month, year } = (0, react_external_store_1.useCursor)(cursor);
    return ((0, jsx_runtime_1.jsxs)("div", { className: "input-group input-group-sm mb-3", children: [(0, jsx_runtime_1.jsx)("span", { className: "input-group-text", id: "inputGroup-sizing-sm", children: "\u0433\u043E\u0434" }), (0, jsx_runtime_1.jsx)("input", { type: "number", className: "form-control", value: year, min: InputPeriodAppState_1.YEAR_MIN, max: InputPeriodAppState_1.YEAR_MAX, onChange: (e) => {
                    try {
                        const year = Number.parseInt(e.target.value);
                        cursor.update((0, InputPeriodAppState_1.inputPeriodSetYearU)(year)).push();
                        if (onChange)
                            onChange();
                    }
                    catch (e) { }
                } }), (0, jsx_runtime_1.jsx)("span", { className: "input-group-text", id: "inputGroup-sizing-sm", children: "\u043C\u0435\u0441\u044F\u0446" }), (0, jsx_runtime_1.jsx)("input", { type: "number", className: "form-control", value: month, min: InputPeriodAppState_1.MONTH_MIN, max: InputPeriodAppState_1.MONTH_MAX, onChange: (e) => {
                    try {
                        const month = Number.parseInt(e.target.value);
                        cursor.update((0, InputPeriodAppState_1.inputPeriodSetMonthU)(month)).push();
                        if (onChange)
                            onChange();
                    }
                    catch (e) { }
                } })] }));
};
exports.InputPeriod = InputPeriod;
//# sourceMappingURL=InputPeriodView.js.map