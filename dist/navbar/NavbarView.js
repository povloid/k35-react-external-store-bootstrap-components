"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Navbar = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const react_1 = require("react");
const NavbarAppState_1 = require("./NavbarAppState");
const Navbar = (props) => {
    const { cursor } = props;
    const state = (0, react_external_store_1.useCursor)(cursor);
    (0, react_1.useEffect)(() => {
        cursor.update(NavbarAppState_1.navbarSetupActivesFromWindow).push();
    }, [cursor]);
    return ((0, jsx_runtime_1.jsx)("nav", { className: "navbar navbar-expand-lg bg-body-tertiary", children: (0, jsx_runtime_1.jsxs)("div", { className: "container-fluid", children: [(0, jsx_runtime_1.jsx)("a", { className: "navbar-brand", href: props.brand.href, children: props.brand.body }), (0, jsx_runtime_1.jsx)("button", { className: "navbar-toggler", type: "button", "data-bs-toggle": "collapse", "data-bs-target": "#navbarSupportedContent", "aria-controls": "navbarSupportedContent", "aria-expanded": "false", "aria-label": "Toggle navigation", children: (0, jsx_runtime_1.jsx)("span", { className: "navbar-toggler-icon" }) }), (0, jsx_runtime_1.jsxs)("div", { className: "collapse navbar-collapse", id: "navbarSupportedContent", children: [(0, jsx_runtime_1.jsx)("ul", { className: "navbar-nav me-auto mb-2 mb-lg-0", children: state.items.map((o, i) => selectItemByType(cursor, o, i)) }), state.rightItems.length === 0 ?
                            null :
                            (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("ul", { className: "navbar-nav me-auto mb-2 mb-lg-0", children: state.rightItems.map((o, i) => selectItemByType(cursor, o, i)) }) })] })] }) }));
};
exports.Navbar = Navbar;
const selectItemByType = (cursor, item, i) => {
    switch (item.type) {
        case "item":
            return (0, jsx_runtime_1.jsx)(NavbarItem, { item: item, cursor: cursor }, i);
        case "dropdown":
            return (0, jsx_runtime_1.jsx)(NavbarDropdown, { item: item, cursor: cursor }, i);
    }
};
const NavbarItem = ({ cursor, item }) => {
    (0, react_external_store_1.useCursor)(cursor);
    const active = item.active;
    const onClick = () => {
        cursor.update((0, NavbarAppState_1.navbarSetActiveU)(item)).push();
    };
    return ((0, jsx_runtime_1.jsx)("li", { className: "nav-item", children: (0, jsx_runtime_1.jsx)("a", { className: "nav-link" + (active ? " active" : ""), href: item.href, onClick: onClick, children: item.text }) }));
};
const NavbarDropdown = ({ cursor, item }) => {
    (0, react_external_store_1.useCursor)(cursor);
    const onClick = () => cursor.update((0, NavbarAppState_1.navbarSetActiveU)(item)).push();
    return ((0, jsx_runtime_1.jsxs)("li", { className: "nav-item dropdown", children: [(0, jsx_runtime_1.jsx)("a", { className: "nav-link dropdown-toggle", href: "# ", role: "button", "data-bs-toggle": "dropdown", "aria-expanded": "false", onClick: onClick, children: item.text }), (0, jsx_runtime_1.jsx)("ul", { className: "dropdown-menu", children: item.menu?.map((item, i) => (0, jsx_runtime_1.jsx)(NavbarDropdownMenuItem, { menuItem: item, cursor: cursor }, i)) })] }));
};
const NavbarDropdownMenuItem = ({ cursor, menuItem }) => {
    (0, react_external_store_1.useCursor)(cursor);
    switch (menuItem.type) {
        case "item":
            return (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("a", { className: "dropdown-item", href: menuItem.href, children: menuItem.text }) });
        case "divider":
            return (0, jsx_runtime_1.jsx)("li", { children: (0, jsx_runtime_1.jsx)("hr", { className: "dropdown-divider" }) });
    }
};
//# sourceMappingURL=NavbarView.js.map