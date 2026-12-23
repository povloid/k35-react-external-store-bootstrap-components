"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tableSetItemsU = exports.tableSetItems = exports.tableAppStateInit = void 0;
const fp_1 = require("@k35/fp");
exports.tableAppStateInit = {
    items: []
};
const tableSetItems = (state, items) => ({ ...state, items });
exports.tableSetItems = tableSetItems;
exports.tableSetItemsU = (0, fp_1.asUpdate)(exports.tableSetItems);
//# sourceMappingURL=TableAppState.js.map