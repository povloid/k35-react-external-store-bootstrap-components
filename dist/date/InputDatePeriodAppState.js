"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.disableToDate = exports.enableToDate = exports.getInputDatePeriodValueWithTz = exports.getInputDatePeriodValue = exports.setInputDatePeriodValueAsUpdate = exports.setInputDatePeriodValue = exports.newInputDatePeriodAppState = void 0;
const fp_1 = require("@k35/fp");
const InputDateAppState_1 = require("../input/InputDateAppState");
const newInputDatePeriodAppState = () => structuredClone({
    fromDate: (0, InputDateAppState_1.newInputDateAppStateInit)(),
    toDate: (0, InputDateAppState_1.newInputDateAppStateInit)(),
    enableToDate: false
});
exports.newInputDatePeriodAppState = newInputDatePeriodAppState;
const setInputDatePeriodValue = (state, value) => ({
    ...state,
    fromDate: (0, InputDateAppState_1.newInputDateAppStateInit)(),
    toDate: (0, InputDateAppState_1.newInputDateAppStateInit)(),
    enableToDate: Boolean(value.toDate)
});
exports.setInputDatePeriodValue = setInputDatePeriodValue;
exports.setInputDatePeriodValueAsUpdate = (0, fp_1.asUpdate)(exports.setInputDatePeriodValue);
const getInputDatePeriodValue = (state) => state.fromDate
    ? ({
        fromDate: (0, InputDateAppState_1.inputDateValue)(state.fromDate),
        toDate: state.enableToDate ? (0, InputDateAppState_1.inputDateValue)(state.toDate) : undefined
    })
    : undefined;
exports.getInputDatePeriodValue = getInputDatePeriodValue;
const getInputDatePeriodValueWithTz = (state) => state.fromDate
    ? ({
        fromDate: (0, InputDateAppState_1.getInputDateValueWithTZ)(state.fromDate),
        toDate: state.enableToDate ? (0, InputDateAppState_1.getInputDateValueWithTZ)(state.toDate) : undefined
    })
    : undefined;
exports.getInputDatePeriodValueWithTz = getInputDatePeriodValueWithTz;
const enableToDate = (state) => ({
    ...state,
    enableToDate: true
});
exports.enableToDate = enableToDate;
const disableToDate = (state) => ({
    ...state,
    enableToDate: false
});
exports.disableToDate = disableToDate;
//# sourceMappingURL=InputDatePeriodAppState.js.map