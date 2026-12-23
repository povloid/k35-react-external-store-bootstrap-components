"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiterBlock = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const FilterByAppState_1 = require("./FilterByAppState");
const FiterBlock = ({ cursor, children, className, onClose }) => {
    const { isActive, title } = (0, react_external_store_1.useCursor)(cursor);
    if (!isActive)
        return;
    return ((0, jsx_runtime_1.jsxs)("div", { className: className, children: [(0, jsx_runtime_1.jsxs)("div", { className: "d-flex justify-content-start", children: [(0, jsx_runtime_1.jsx)("small", { children: (0, jsx_runtime_1.jsx)("button", { type: "button", className: "btn-close", onClick: (e) => {
                                e.stopPropagation();
                                cursor.update((0, FilterByAppState_1.fileterBySetActiveAsU)(false)).push();
                                if (onClose)
                                    onClose();
                            } }) }), (0, jsx_runtime_1.jsx)("label", { children: title })] }), children] }));
};
exports.FiterBlock = FiterBlock;
//# sourceMappingURL=FilterByViews.js.map