"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CloseButtonWithState = exports.CloseButton = exports.CancelButtonWithState = exports.CancelButton = exports.AcceptButtonWithState = exports.AcceptButton = exports.DelButtonWithState = exports.DelButton = exports.EditButtonWithState = exports.EditButton = exports.AddButtonWithState = exports.AddButton = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const IconMdiView_1 = require("../icon/IconMdiView");
const ButtonView_1 = require("./ButtonView");
const AddButton = (props) => (0, jsx_runtime_1.jsxs)(ButtonView_1.Button, { ...props, children: [(0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "plus" }), "  \u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C"] });
exports.AddButton = AddButton;
const AddButtonWithState = (props) => {
    const { disabled } = (0, react_external_store_1.useCursor)(props.cursor);
    return ((0, jsx_runtime_1.jsx)(exports.AddButton, { ...props, disabled: disabled }));
};
exports.AddButtonWithState = AddButtonWithState;
const EditButton = (props) => (0, jsx_runtime_1.jsxs)(ButtonView_1.Button, { ...props, children: [(0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "pencil" }), "  \u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C"] });
exports.EditButton = EditButton;
const EditButtonWithState = (props) => {
    const { disabled } = (0, react_external_store_1.useCursor)(props.cursor);
    return ((0, jsx_runtime_1.jsx)(exports.EditButton, { ...props, disabled: disabled }));
};
exports.EditButtonWithState = EditButtonWithState;
const DelButton = (props) => (0, jsx_runtime_1.jsxs)(ButtonView_1.Button, { ...props, children: [(0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "minus" }), "  \u0423\u0434\u0430\u043B\u0438\u0442\u044C"] });
exports.DelButton = DelButton;
const DelButtonWithState = (props) => {
    const { disabled } = (0, react_external_store_1.useCursor)(props.cursor);
    return ((0, jsx_runtime_1.jsx)(exports.DelButton, { ...props, disabled: disabled }));
};
exports.DelButtonWithState = DelButtonWithState;
const AcceptButton = (props) => (0, jsx_runtime_1.jsxs)(ButtonView_1.Button, { ...props, children: [(0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "check" }), " \u041F\u0440\u0438\u043D\u044F\u0442\u044C"] });
exports.AcceptButton = AcceptButton;
const AcceptButtonWithState = (props) => {
    const { disabled } = (0, react_external_store_1.useCursor)(props.cursor);
    return ((0, jsx_runtime_1.jsx)(exports.AcceptButton, { ...props, disabled: disabled }));
};
exports.AcceptButtonWithState = AcceptButtonWithState;
const CancelButton = (props) => (0, jsx_runtime_1.jsxs)(ButtonView_1.Button, { ...props, children: [(0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "cancel" }), "  \u041E\u0442\u043C\u0435\u043D\u0430"] });
exports.CancelButton = CancelButton;
const CancelButtonWithState = (props) => {
    const { disabled } = (0, react_external_store_1.useCursor)(props.cursor);
    return ((0, jsx_runtime_1.jsx)(exports.EditButton, { ...props, disabled: disabled }));
};
exports.CancelButtonWithState = CancelButtonWithState;
const CloseButton = (props) => (0, jsx_runtime_1.jsxs)(ButtonView_1.Button, { ...props, children: [(0, jsx_runtime_1.jsx)(IconMdiView_1.IconMdi, { iname: "close" }), "  \u0417\u0430\u043A\u0440\u044B\u0442\u044C"] });
exports.CloseButton = CloseButton;
const CloseButtonWithState = (props) => {
    const { disabled } = (0, react_external_store_1.useCursor)(props.cursor);
    return ((0, jsx_runtime_1.jsx)(exports.EditButton, { ...props, disabled: disabled }));
};
exports.CloseButtonWithState = CloseButtonWithState;
//# sourceMappingURL=StandartButton.js.map