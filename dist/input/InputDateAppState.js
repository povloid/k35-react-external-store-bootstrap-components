"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inputDateSetValueU = exports.inputDateSetValue = exports.getInputDateValueWithTZ = exports.inputDateValue = exports.newInputDateAppStateInit = exports.inputDateAppStateInit = void 0;
const fp_1 = require("@k35/fp");
exports.inputDateAppStateInit = "";
const newInputDateAppStateInit = () => "";
exports.newInputDateAppStateInit = newInputDateAppStateInit;
const inputDateValue = (state) => state?.trim().length > 0
    ? new Date(state)
    : undefined;
exports.inputDateValue = inputDateValue;
const getInputDateValueWithTZ = (state) => state?.trim().length > 0
    ? new Date(Date.parse(state) + new Date().getTimezoneOffset() * 60 * 1000)
    : undefined;
exports.getInputDateValueWithTZ = getInputDateValueWithTZ;
const inputDateSetValue = (state, date) => {
    if (!date)
        return "";
    return date.toISOString();
};
exports.inputDateSetValue = inputDateSetValue;
exports.inputDateSetValueU = (0, fp_1.asUpdate)(exports.inputDateSetValue);
//# sourceMappingURL=InputDateAppState.js.map