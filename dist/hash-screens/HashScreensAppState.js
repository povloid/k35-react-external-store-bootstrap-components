"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.selectedHashScreenSetU = exports.selectedHashScreenSet = exports.selectedHashScreen = void 0;
const fp_1 = require("@k35/fp");
const selectedHashScreen = (state) => state;
exports.selectedHashScreen = selectedHashScreen;
const selectedHashScreenSet = (state, screen) => screen;
exports.selectedHashScreenSet = selectedHashScreenSet;
exports.selectedHashScreenSetU = (0, fp_1.asUpdate)(exports.selectedHashScreenSet);
//# sourceMappingURL=HashScreensAppState.js.map