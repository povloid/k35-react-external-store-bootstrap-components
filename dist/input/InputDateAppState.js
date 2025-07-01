import { asUpdate } from "@k35/fp";
export var inputDateAppStateInit = "";
export var newInputDateAppStateInit = function () { return ""; };
export var inputDateValue = function (state) {
    return (state === null || state === void 0 ? void 0 : state.trim().length) > 0
        ? new Date(state)
        : undefined;
};
export var getInputDateValueWithTZ = function (state) {
    return (state === null || state === void 0 ? void 0 : state.trim().length) > 0
        ? new Date(Date.parse(state) + new Date().getTimezoneOffset() * 60 * 1000)
        : undefined;
};
export var inputDateSetValue = function (state, date) {
    if (!date)
        return "";
    return date.toISOString();
};
export var inputDateSetValueU = asUpdate(inputDateSetValue);
//# sourceMappingURL=InputDateAppState.js.map