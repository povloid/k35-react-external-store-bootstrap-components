"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.modalHide = exports.modalShow = exports.modalAppStateInit = void 0;
exports.modalAppStateInit = {
    show: false
};
const modalShow = (s) => ({ ...s, show: true });
exports.modalShow = modalShow;
const modalHide = (s) => ({ ...s, show: false });
exports.modalHide = modalHide;
//# sourceMappingURL=ModalAppState.js.map