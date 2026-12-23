"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.navSetActiveU = exports.navSetActive = exports.navIsActive = exports.navAppStateInit = void 0;
const fp_1 = require("@k35/fp");
exports.navAppStateInit = {
    active: "none",
};
const navIsActive = (state, acitve) => state.active === acitve;
exports.navIsActive = navIsActive;
const navSetActive = (state, active) => ({ ...state, active: active });
exports.navSetActive = navSetActive;
exports.navSetActiveU = (0, fp_1.asUpdate)(exports.navSetActive);
//# sourceMappingURL=NavAppState.js.map