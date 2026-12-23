"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.alertsDelU = exports.alertsDel = exports.alertsAddU = exports.alertsAdd = exports.alertsClear = exports.alertsAppStateInit = void 0;
const fp_1 = require("@k35/fp");
let id = 0;
function generateNextId() {
    return `alert-${id++}`;
}
exports.alertsAppStateInit = [];
const alertsClear = () => [];
exports.alertsClear = alertsClear;
const alertsAdd = (alerts, { type, message, id }) => [...alerts, { type, message, id: id || generateNextId() }];
exports.alertsAdd = alertsAdd;
exports.alertsAddU = (0, fp_1.asUpdate)(exports.alertsAdd);
const alertsDel = (alerts, alertId) => [...alerts.filter((a) => a.id !== alertId)];
exports.alertsDel = alertsDel;
exports.alertsDelU = (0, fp_1.asUpdate)(exports.alertsDel);
//# sourceMappingURL=AlertsAppState.js.map