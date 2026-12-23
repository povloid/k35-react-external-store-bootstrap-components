"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paginatorSetPageSizeU = exports.paginatorSetPageSize = exports.paginatorToNextPage = exports.paginatorToPrevPage = exports.paginatorToFirstPage = exports.paginatorValue = exports.paginatorAppStateInit = exports.paginatorSizes = void 0;
const fp_1 = require("@k35/fp");
exports.paginatorSizes = [10, 20, 50, 100];
exports.paginatorAppStateInit = {
    page: 0,
    size: 10
};
const paginatorValue = ({ page, size }) => ({ page, size });
exports.paginatorValue = paginatorValue;
const paginatorToFirstPage = (state) => ({ ...state, page: 0 });
exports.paginatorToFirstPage = paginatorToFirstPage;
const paginatorToPrevPage = (state) => ({
    ...state,
    page: state.page === 0 ? 0 : state.page - 1
});
exports.paginatorToPrevPage = paginatorToPrevPage;
const paginatorToNextPage = (state) => ({
    ...state,
    page: state.page + 1
});
exports.paginatorToNextPage = paginatorToNextPage;
const paginatorSetPageSize = (state, size) => ({ ...state, size });
exports.paginatorSetPageSize = paginatorSetPageSize;
exports.paginatorSetPageSizeU = (0, fp_1.asUpdate)(exports.paginatorSetPageSize);
//# sourceMappingURL=PaginatorAppState.js.map