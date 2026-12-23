"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.homeNavBarItem = void 0;
const HomeButtonView_1 = require("./HomeButtonView");
const homeNavBarItem = () => ({
    text: (0, HomeButtonView_1.HomeButton)(),
    type: "item",
    href: "/"
});
exports.homeNavBarItem = homeNavBarItem;
//# sourceMappingURL=HomeNavBarItem.js.map