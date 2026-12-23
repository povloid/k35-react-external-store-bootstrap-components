"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Alerts = exports.Alert = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const react_1 = require("react");
const AlertsAppState_1 = require("./AlertsAppState");
const Alert = ({ type, children, onClose }) => ((0, jsx_runtime_1.jsxs)("div", { className: `alert alert-${type} alert-dismissible`, role: "alert", children: [children, onClose
            ?
                (0, jsx_runtime_1.jsx)("button", { type: "button", className: "close", onClick: onClose, children: (0, jsx_runtime_1.jsx)("span", { children: "\u00D7" }) })
            :
                null] }));
exports.Alert = Alert;
const Alerts = ({ cursor }) => {
    const alerts = (0, react_external_store_1.useCursor)(cursor);
    return ((0, jsx_runtime_1.jsx)(react_1.Fragment, { children: alerts.map(({ id, type, message }) => (0, jsx_runtime_1.jsx)(exports.Alert, { type: type, onClose: () => cursor.update(state => (0, AlertsAppState_1.alertsDel)(state, id)).push(), children: message }, id)) }));
};
exports.Alerts = Alerts;
//# sourceMappingURL=AlertsView.js.map