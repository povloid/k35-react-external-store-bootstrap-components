"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Popover = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const IconMdiView_1 = require("../icon/IconMdiView");
const Popover = ({ header, children }) => {
    const [show, setShow] = (0, react_1.useState)(false);
    const toggleShow = () => setShow(!show);
    return ((0, jsx_runtime_1.jsxs)("div", { style: { width: 24, height: 24, padding: 0, position: "relative" }, children: [(0, jsx_runtime_1.jsx)("button", { className: "btn btn-link bth-sm", style: { width: 24, height: 24, padding: 0 }, onClick: toggleShow, children: (0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "information-outline" }) }), show &&
                (0, jsx_runtime_1.jsxs)("div", { className: "popover fade bs-popover-right show", style: {
                        minWidth: 200,
                        position: "absolute", top: 24, left: "10%",
                        transform: "translate(-10%, 0%)",
                        boxShadow: "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px"
                    }, children: [(0, jsx_runtime_1.jsx)("div", { className: "arrow text-muted", style: { position: "absolute", top: -13, left: "10%" }, children: (0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "menu-up" }) }), (0, jsx_runtime_1.jsxs)("h3", { className: "popover-header", children: [header, (0, jsx_runtime_1.jsx)("button", { type: "button", className: "btn-close", "aria-label": "Close", style: {
                                        position: "absolute",
                                        right: 5,
                                        top: 5,
                                        fontSize: 10
                                    }, onClick: (e) => {
                                        e.stopPropagation();
                                        toggleShow();
                                    } })] }), (0, jsx_runtime_1.jsx)("div", { className: "popover-body", children: children })] })] }));
};
exports.Popover = Popover;
//# sourceMappingURL=PopoverView.js.map