"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HashScreen = exports.HashScreens = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const react_1 = require("react");
const HashScreensAppState_1 = require("./HashScreensAppState");
const HashTools_1 = require("./HashTools");
const CursorContext = (0, react_1.createContext)(new react_external_store_1.ExternalStore("none"));
const HashScreens = (props) => {
    const state = (0, react_external_store_1.useCursor)(props.cursor);
    const currentScreen = (0, HashScreensAppState_1.selectedHashScreen)(state);
    (0, react_1.useEffect)(() => {
        const handleHash = () => {
            const hash = window.location.hash;
            const [screen, params] = (0, HashTools_1.getHashAndParams)(hash);
            console.log('Выбран экран:', screen, params && " с параметрами " + params);
            props.cursor.update((0, HashScreensAppState_1.selectedHashScreenSetU)(hash)).push();
        };
        window.addEventListener("popstate", handleHash);
        window.location.hash = currentScreen;
        return () => {
            window.removeEventListener("popstate", handleHash);
        };
    }, [currentScreen]);
    return ((0, jsx_runtime_1.jsx)(CursorContext.Provider, { value: props.cursor, children: props.children }));
};
exports.HashScreens = HashScreens;
const HashScreen = (props) => {
    const cursor = (0, react_1.useContext)(CursorContext);
    const state = (0, react_external_store_1.useCursor)(cursor);
    return (0, HashTools_1.getHash)(state) === props.hash ? props.children : null;
};
exports.HashScreen = HashScreen;
//# sourceMappingURL=HashScreensView.js.map