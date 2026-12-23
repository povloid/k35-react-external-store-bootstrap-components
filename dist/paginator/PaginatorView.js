"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Paginator = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const IconMdiView_1 = require("../icon/IconMdiView");
const PaginatorAppState_1 = require("./PaginatorAppState");
const Paginator = (props) => {
    const { page, size } = (0, react_external_store_1.useCursor)(props.cursor);
    const goToFirstPage = () => {
        props.cursor.update(PaginatorAppState_1.paginatorToFirstPage).push();
        if (props.onChange)
            props.onChange();
    };
    const goToPrevPage = () => {
        props.cursor.update(PaginatorAppState_1.paginatorToPrevPage).push();
        if (props.onChange)
            props.onChange();
    };
    const goToNextPage = () => {
        props.cursor.update(PaginatorAppState_1.paginatorToNextPage).push();
        if (props.onChange)
            props.onChange();
    };
    const selectSize = (e) => {
        const size = parseInt(e.target.value);
        props.cursor.update((0, PaginatorAppState_1.paginatorSetPageSizeU)(size)).push();
        if (props.onChange)
            props.onChange();
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "input-group", children: [(0, jsx_runtime_1.jsx)("button", { className: "btn btn-outline-secondary", type: "button", onClick: goToFirstPage, children: (0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "chevron-double-left" }) }), (0, jsx_runtime_1.jsx)("button", { className: "btn btn-outline-secondary", type: "button", onClick: goToPrevPage, children: (0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "chevron-left" }) }), (0, jsx_runtime_1.jsxs)("span", { className: "input-group-text", children: ["\u0441\u0442\u0440. ", page + 1] }), (0, jsx_runtime_1.jsx)("select", { className: "form-select", style: { maxWidth: 86 }, onChange: selectSize, value: size, children: PaginatorAppState_1.paginatorSizes.map((isize) => ((0, jsx_runtime_1.jsx)("option", { value: isize, children: isize }, isize))) }), (0, jsx_runtime_1.jsx)("button", { className: "btn btn-outline-secondary", type: "button", onClick: goToNextPage, children: (0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "chevron-right" }) })] }));
};
exports.Paginator = Paginator;
//# sourceMappingURL=PaginatorView.js.map