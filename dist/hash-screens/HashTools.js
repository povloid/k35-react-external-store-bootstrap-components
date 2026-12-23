"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHashParams = exports.getWindowLocationHashParams = exports.getHash = exports.getWindowLocationHash = exports.getHashAndParams = void 0;
const getHashAndParams = (hash) => hash.split("?").slice(0, 2);
exports.getHashAndParams = getHashAndParams;
const getWindowLocationHash = () => (0, exports.getHash)(window.location.hash);
exports.getWindowLocationHash = getWindowLocationHash;
const getHash = (hash) => (0, exports.getHashAndParams)(hash)[0];
exports.getHash = getHash;
const getWindowLocationHashParams = () => (0, exports.getHashParams)(window.location.hash);
exports.getWindowLocationHashParams = getWindowLocationHashParams;
const getHashParams = (hash) => {
    const params = (0, exports.getHashAndParams)(hash)[1];
    return new URLSearchParams(params);
};
exports.getHashParams = getHashParams;
//# sourceMappingURL=HashTools.js.map