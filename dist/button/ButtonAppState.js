"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buttonSetDisableC = exports.buttonSetDisable = exports.buttonDisable = exports.buttonEnable = exports.buttonAppStateInit = void 0;
const fp_1 = require("@k35/fp");
exports.buttonAppStateInit = {};
const buttonEnable = (state) => ({
    ...state,
    disabled: undefined,
});
exports.buttonEnable = buttonEnable;
const buttonDisable = (state) => ({
    ...state,
    disabled: true,
});
exports.buttonDisable = buttonDisable;
const buttonSetDisable = (state, disabled) => ({ ...state, disabled });
exports.buttonSetDisable = buttonSetDisable;
exports.buttonSetDisableC = (0, fp_1.asUpdate)(exports.buttonSetDisable);
//# sourceMappingURL=ButtonAppState.js.map