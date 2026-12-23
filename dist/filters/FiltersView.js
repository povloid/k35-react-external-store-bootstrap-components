"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiltersButton = exports.Filters = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const IconMdiView_1 = require("../icon/IconMdiView");
const FilterByAppState_1 = require("./FilterByAppState");
const Filters = ({ service, children }) => ((0, jsx_runtime_1.jsx)("div", { className: "d-flex flex-wrap gap-3", children: children }));
exports.Filters = Filters;
const FiltersButton = ({ service, onChange }) => {
    (0, react_external_store_1.useCursor)(service.cursor);
    const activeFilters = service.services.filter((o) => o.isActive());
    const notActiveFilters = service.services.filter((o) => !o.isActive());
    return ((0, jsx_runtime_1.jsxs)("div", { className: "btn-group ms-1", children: [(0, jsx_runtime_1.jsxs)("button", { type: "button", className: "btn btn-secondary dropdown-toggle", "data-bs-toggle": "dropdown", "aria-expanded": "false", children: [(0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "filter" }), " \u0424\u0438\u043B\u044C\u0442\u0440"] }), (0, jsx_runtime_1.jsx)("ul", { className: "dropdown-menu", children: [
                    ...notActiveFilters.map((o, i) => {
                        const { title } = o.getFilterCursor().get();
                        const onClick = () => {
                            o.getFilterCursor().update(FilterByAppState_1.fileterBySetActive).push();
                            service.cursor.push();
                            if (onChange)
                                onChange();
                        };
                        return ((0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("button", { className: "dropdown-item", onClick: onClick, children: title }) }, title));
                    }),
                    activeFilters.length > 0 && ((0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("hr", { className: "dropdown-divider" }) }, "line")),
                    ...(activeFilters.length > 0
                        ? [
                            (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("button", { className: "dropdown-item", onClick: () => {
                                        service.clearAll();
                                        if (onChange)
                                            onChange();
                                    }, children: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0432\u0441\u0435" }) }, "clear-all")
                        ]
                        : [])
                ] })] }));
};
exports.FiltersButton = FiltersButton;
//# sourceMappingURL=FiltersView.js.map