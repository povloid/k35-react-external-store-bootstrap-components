"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NavBlock = exports.NavItem = exports.Nav = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const react_1 = require("react");
const NavAppState_1 = require("./NavAppState");
let id = 0;
function generateNextId() {
    return `nav-item-${id++}`;
}
const Nav = ({ type, children }) => {
    return ((0, jsx_runtime_1.jsx)("ul", { className: `nav nav-${type}`, children: children }));
};
exports.Nav = Nav;
const NavItem = ({ acitveKey, acitve, cursor, children, onChange, }) => {
    (0, react_1.useEffect)(() => {
        if (acitve)
            cursor.update((0, NavAppState_1.navSetActiveU)(acitveKey)).push();
        return () => { };
    }, [acitveKey]);
    const state = (0, react_external_store_1.useCursor)(cursor);
    const isAcitve = (0, NavAppState_1.navIsActive)(state, acitveKey);
    const onClick = () => {
        cursor.update((0, NavAppState_1.navSetActiveU)(acitveKey)).push();
        if (onChange)
            onChange();
    };
    return ((0, jsx_runtime_1.jsx)("li", { className: "nav-item", onClick: onClick, children: (0, jsx_runtime_1.jsx)("a", { className: `nav-link ${isAcitve ? "active" : ""}`, "aria-current": "page", style: { cursor: "pointer" }, children: children }) }));
};
exports.NavItem = NavItem;
const NavBlock = ({ acitveKey, cursor, children }) => {
    const state = (0, react_external_store_1.useCursor)(cursor);
    const isAcitve = (0, NavAppState_1.navIsActive)(state, acitveKey);
    return isAcitve ? children : null;
};
exports.NavBlock = NavBlock;
//# sourceMappingURL=NavView.js.map