"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fileterBySetActiveAsU = exports.fileterBySetActiveAs = exports.fileterBySetNotActive = exports.fileterBySetActive = exports.fileterByIsNotActive = exports.fileterByIsActive = void 0;
const fp_1 = require("@k35/fp");
const fileterByIsActive = (state) => state.isActive;
exports.fileterByIsActive = fileterByIsActive;
const fileterByIsNotActive = (state) => !state.isActive;
exports.fileterByIsNotActive = fileterByIsNotActive;
const fileterBySetActive = (state) => ({ ...state, isActive: true });
exports.fileterBySetActive = fileterBySetActive;
const fileterBySetNotActive = (state) => ({ ...state, isActive: false });
exports.fileterBySetNotActive = fileterBySetNotActive;
const fileterBySetActiveAs = (state, isActive) => ({
    ...state,
    isActive
});
exports.fileterBySetActiveAs = fileterBySetActiveAs;
exports.fileterBySetActiveAsU = (0, fp_1.asUpdate)(exports.fileterBySetActiveAs);
//# sourceMappingURL=FilterByAppState.js.map