"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inputPeriodSetMonthU = exports.inputPeriodSetMonth = exports.inputPeriodSetYearU = exports.inputPeriodSetYear = exports.inputPeriodSetValueU = exports.inputPeriodSetValue = exports.inputPeriodGetValue = exports.inputPeriodAppStateInit = exports.MONTH_MAX = exports.MONTH_MIN = exports.monthes = exports.YEAR_MAX = exports.YEAR_MIN = exports.years = void 0;
const fp_1 = require("@k35/fp");
exports.years = Array(256).map((_, i) => i + 2050);
exports.YEAR_MIN = exports.years[0];
exports.YEAR_MAX = exports.years[exports.years.length - 1];
exports.monthes = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
exports.MONTH_MIN = 1;
exports.MONTH_MAX = 12;
exports.inputPeriodAppStateInit = {
    year: new Date().getFullYear(),
    month: (new Date().getMonth() + 1)
};
const inputPeriodGetValue = (state) => ({ ...state });
exports.inputPeriodGetValue = inputPeriodGetValue;
const inputPeriodSetValue = (_, state) => ({
    ...state
});
exports.inputPeriodSetValue = inputPeriodSetValue;
exports.inputPeriodSetValueU = (0, fp_1.asUpdate)(exports.inputPeriodSetValue);
const inputPeriodSetYear = (state, year) => ({ ...state, year });
exports.inputPeriodSetYear = inputPeriodSetYear;
exports.inputPeriodSetYearU = (0, fp_1.asUpdate)(exports.inputPeriodSetYear);
const inputPeriodSetMonth = (state, month) => ({
    ...state,
    month
});
exports.inputPeriodSetMonth = inputPeriodSetMonth;
exports.inputPeriodSetMonthU = (0, fp_1.asUpdate)(exports.inputPeriodSetMonth);
//# sourceMappingURL=InputPeriodAppState.js.map