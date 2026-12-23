"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Currency = void 0;
const Currency = ({ value, currency }) => {
    if (value === undefined || value === null || value === 0)
        return;
    const code = (currency ?? "USD");
    const str = value?.toLocaleString(undefined, { style: "currency", currency: code, currencyDisplay: "code" })
        .replace(code, "");
    return str;
};
exports.Currency = Currency;
//# sourceMappingURL=CurrencyView.js.map