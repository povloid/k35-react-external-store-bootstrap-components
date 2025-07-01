var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
import { asUpdate } from "@k35/fp";
import { getInputDateValueWithTZ, inputDateValue, newInputDateAppStateInit } from "../input/InputDateAppState";
export var newInputDatePeriodAppState = function () {
    return structuredClone({
        fromDate: newInputDateAppStateInit(),
        toDate: newInputDateAppStateInit(),
        enableToDate: false
    });
};
export var setInputDatePeriodValue = function (state, value) { return (__assign(__assign({}, state), { fromDate: newInputDateAppStateInit(), toDate: newInputDateAppStateInit(), enableToDate: Boolean(value.toDate) })); };
export var setInputDatePeriodValueAsUpdate = asUpdate(setInputDatePeriodValue);
export var getInputDatePeriodValue = function (state) {
    return state.fromDate
        ? ({
            fromDate: inputDateValue(state.fromDate),
            toDate: state.enableToDate ? inputDateValue(state.toDate) : undefined
        })
        : undefined;
};
export var getInputDatePeriodValueWithTz = function (state) {
    return state.fromDate
        ? ({
            fromDate: getInputDateValueWithTZ(state.fromDate),
            toDate: state.enableToDate ? getInputDateValueWithTZ(state.toDate) : undefined
        })
        : undefined;
};
export var enableToDate = function (state) { return (__assign(__assign({}, state), { enableToDate: true })); };
export var disableToDate = function (state) { return (__assign(__assign({}, state), { enableToDate: false })); };
//# sourceMappingURL=InputDatePeriodAppState.js.map