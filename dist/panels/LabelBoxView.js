"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LabelBox = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const IconMdiView_1 = require("../icon/IconMdiView");
const LabelBox = (props) => {
    return ((0, jsx_runtime_1.jsxs)("div", { className: "label-box " + props.className, children: [(0, jsx_runtime_1.jsxs)("small", { children: [props.icon && (0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: props.icon }), props.title] }), (0, jsx_runtime_1.jsx)("div", { children: props.children })] }));
};
exports.LabelBox = LabelBox;
//# sourceMappingURL=LabelBoxView.js.map