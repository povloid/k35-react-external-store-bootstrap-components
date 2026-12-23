"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfoItem = exports.InfoItemsBlock = exports.InfoBlock = exports.InfoIndexedGroup = exports.InfoBox = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const IconMdiView_1 = require("../icon/IconMdiView");
let index = 0;
function getIndex() {
    return index++;
}
const lineStyle = { borderTop: "dashed", maxHeight: 2 };
const isEmpty = (children) => react_1.Children.toArray(children).filter((element) => (0, react_1.isValidElement)(element)
    && element?.props?.children !== undefined
    && element?.props?.children !== null
    && element?.props?.children !== false
    && element?.props?.children !== ""
    && react_1.Children.toArray(element?.props?.children).length > 0).length === 0;
const InfoBox = ({ children, className }) => (0, jsx_runtime_1.jsx)("div", { className: `mb-3 ${className}`, children: children });
exports.InfoBox = InfoBox;
const InfoIndexedGroup = ({ children, className }) => {
    const items = react_1.Children.toArray(children).map((child, i) => (0, jsx_runtime_1.jsxs)(exports.InfoBox, { className: className, children: [(0, jsx_runtime_1.jsxs)("div", { className: `d-flex align-items-center`, children: [(0, jsx_runtime_1.jsx)("hr", { className: "m-0 flex-fill hr-dashed", style: lineStyle }), (0, jsx_runtime_1.jsx)("span", { className: "m-0 px-2 small text-muted", children: (0, jsx_runtime_1.jsxs)("em", { children: ["\u0417\u0430\u043F\u0438\u0441\u044C ", i + 1] }) }), (0, jsx_runtime_1.jsx)("hr", { className: "m-0 flex-fill hr-dashed", style: lineStyle })] }), child] }, getIndex()));
    if (items.length === 0)
        return;
    return ((0, jsx_runtime_1.jsx)("div", { className: "mb-4", children: items }));
};
exports.InfoIndexedGroup = InfoIndexedGroup;
const InfoBlock = ({ title, count, children, icon, className }) => {
    if (isEmpty(children))
        return;
    return ((0, jsx_runtime_1.jsxs)("div", { className: className, children: [(0, jsx_runtime_1.jsxs)("div", { className: "d-flex justify-content-between", children: [(0, jsx_runtime_1.jsxs)("div", { className: "fw-bold", children: [icon && (0, jsx_runtime_1.jsx)("span", { style: { fontSize: "1.3em" }, children: (0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: icon }) }), " ", title] }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("b", { children: count }) })] }), (0, jsx_runtime_1.jsx)("div", { className: "table-group-divider mb-3" }), children] }));
};
exports.InfoBlock = InfoBlock;
const InfoItemsBlock = ({ title, children, icon, className }) => {
    const isEmpty = react_1.Children.toArray(children).filter((element) => (0, react_1.isValidElement)(element)
        && element?.props?.children !== undefined
        && element?.props?.children !== null
        && element?.props?.children !== false
        && element?.props?.children !== "").length === 0;
    if (isEmpty)
        return;
    return ((0, jsx_runtime_1.jsx)(exports.InfoBlock, { icon: icon, title: title, className: className, children: (0, jsx_runtime_1.jsx)("div", { className: "table-responsive mb-3", children: (0, jsx_runtime_1.jsx)("table", { className: "table table-hover", children: (0, jsx_runtime_1.jsx)("tbody", { className: "", children: children }) }) }) }));
};
exports.InfoItemsBlock = InfoItemsBlock;
const InfoItem = ({ label, children, className, description }) => {
    if (children === undefined
        || children === null
        || children === false)
        return;
    if ((0, react_1.isValidElement)(children)
        && (children?.props?.value === undefined
            || children?.props?.value === null
            || children?.props?.value === 0))
        return;
    return ((0, jsx_runtime_1.jsxs)("tr", { children: [(0, jsx_runtime_1.jsx)("td", { align: "right", className: "text-muted", width: "60%", children: label }), (0, jsx_runtime_1.jsxs)("td", { className: className, children: [children, description && (0, jsx_runtime_1.jsx)("p", { className: "bd-callout bd-callout-warning", children: (0, jsx_runtime_1.jsx)("small", { children: description }) })] })] }));
};
exports.InfoItem = InfoItem;
//# sourceMappingURL=InfoViews.js.map