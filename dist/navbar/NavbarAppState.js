"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.navbarGetCurrentDefaultScreen = exports.navbarSetupActivesFromWindow = exports.navbarSetActiveU = exports.navbarSetActive = void 0;
const fp_1 = require("@k35/fp");
const HashTools_1 = require("../hash-screens/HashTools");
const navbarSetActive = (state, activeItem) => {
    const items = state.items.map(item => ({ ...item, active: item.href === activeItem.href }));
    return { ...state, items };
};
exports.navbarSetActive = navbarSetActive;
exports.navbarSetActiveU = (0, fp_1.asUpdate)(exports.navbarSetActive);
const navbarSetupActivesFromWindow = (state) => {
    const items = state.items.map(item => ({ ...item, active: item.href === window.location.hash }));
    return { ...state, items };
};
exports.navbarSetupActivesFromWindow = navbarSetupActivesFromWindow;
const navbarGetCurrentDefaultScreen = (state, defaultScreen) => state.items.map(o => o.href).find(o => o === (0, HashTools_1.getWindowLocationHash)()) || defaultScreen;
exports.navbarGetCurrentDefaultScreen = navbarGetCurrentDefaultScreen;
//# sourceMappingURL=NavbarAppState.js.map