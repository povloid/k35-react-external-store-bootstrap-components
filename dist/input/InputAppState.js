"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inputSetValueU = exports.inputSetValue = exports.inputValueOrUndefinedWhenEmpty = exports.inputValueOrUndefined = exports.inputValue = exports.inputAppStateInit = void 0;
const fp_1 = require("@k35/fp");
exports.inputAppStateInit = "";
const inputValue = (state) => state;
exports.inputValue = inputValue;
const inputValueOrUndefined = (state) => state?.length > 0 ? state : undefined;
exports.inputValueOrUndefined = inputValueOrUndefined;
exports.inputValueOrUndefinedWhenEmpty = exports.inputValueOrUndefined;
const inputSetValue = (state, value) => value ?? "";
exports.inputSetValue = inputSetValue;
exports.inputSetValueU = (0, fp_1.asUpdate)(exports.inputSetValue);
//# sourceMappingURL=InputAppState.js.map