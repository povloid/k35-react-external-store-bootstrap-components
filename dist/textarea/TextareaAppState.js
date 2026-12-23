"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.textareaSetValueU = exports.textareaSetValue = exports.textareaValue = exports.textareaAppStateInit = void 0;
const fp_1 = require("@k35/fp");
exports.textareaAppStateInit = "";
const textareaValue = (state) => state;
exports.textareaValue = textareaValue;
const textareaSetValue = (state, value) => value;
exports.textareaSetValue = textareaSetValue;
exports.textareaSetValueU = (0, fp_1.asUpdate)(exports.textareaSetValue);
//# sourceMappingURL=TextareaAppState.js.map