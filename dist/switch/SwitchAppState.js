"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.switchToggele = exports.switchUncheck = exports.switchCheck = exports.switchSetValueU = exports.switchSetValue = exports.switchIsChecked = exports.switchAppStateInit = void 0;
const fp_1 = require("@k35/fp");
exports.switchAppStateInit = false;
const switchIsChecked = (state) => state;
exports.switchIsChecked = switchIsChecked;
const switchSetValue = (_, value) => value;
exports.switchSetValue = switchSetValue;
exports.switchSetValueU = (0, fp_1.asUpdate)(exports.switchSetValue);
const switchCheck = () => true;
exports.switchCheck = switchCheck;
const switchUncheck = () => false;
exports.switchUncheck = switchUncheck;
const switchToggele = (state) => !state;
exports.switchToggele = switchToggele;
//# sourceMappingURL=SwitchAppState.js.map