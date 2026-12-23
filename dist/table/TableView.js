"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Table = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
let keyIndex = 0;
function generateKey(keySuffix) {
    return `${keyIndex++}-${keySuffix}`;
}
const Table = (props) => {
    const { columns, items } = (0, react_external_store_1.useCursor)(props.cursor);
    const ItemRender = props.itemRender
        || (({ o, i }) => (0, jsx_runtime_1.jsx)("tr", { children: (0, jsx_runtime_1.jsx)("td", { colSpan: columns?.length, children: `[${i}] ${o}` }) }, i));
    const responsiveCss = props.responsive === "all"
        ? "table-responsive"
        : props.responsive?.map(o => `table-responsive-${o}`).join(" ");
    const tableCss = "table"
        + (props.hower ? " table-hover" : "")
        + (props.sm ? " table-sm" : "")
        + (props.bordered ? " table-bordered" : "")
        + (props.borderless ? " table-borderless" : "")
        + (props.className ? " " + props.className : "");
    const theadTypeCss = props.theadType && `table-${props.theadType}`;
    return ((0, jsx_runtime_1.jsx)("div", { className: responsiveCss, children: (0, jsx_runtime_1.jsxs)("table", { className: tableCss, children: [props.caption ?? (0, jsx_runtime_1.jsx)("caption", { children: props.caption }), (0, jsx_runtime_1.jsx)("thead", { className: theadTypeCss, children: columns
                        ? ((0, jsx_runtime_1.jsx)("tr", { children: columns.map((o, i) => ((0, jsx_runtime_1.jsx)("th", { scope: "col", children: o.text }, generateKey("table-column")))) })) : (props.thead) }), (0, jsx_runtime_1.jsx)("tbody", { children: items.length > 0 ? (createRenders(props.cursor, items, ItemRender)) : ((0, jsx_runtime_1.jsx)("tr", { children: (0, jsx_runtime_1.jsx)("td", { colSpan: columns?.length, children: "\u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445" }) })) })] }) }));
};
exports.Table = Table;
const createRenders = (cursor, items, ItemRender) => {
    const cc = items.map((o, i) => new react_external_store_1.ExternalStoreCursor(cursor, (state) => state.items[i], (state, newItem) => ({ ...state, items: state.items.slice().map((item, ii) => ii === i ? newItem : item) })));
    return items.map((o, i) => {
        return (0, jsx_runtime_1.jsx)(ItemRender, { o: o, i: i, c: cc[i], cc: cc, tc: cursor }, generateKey("table-item"));
    });
};
//# sourceMappingURL=TableView.js.map