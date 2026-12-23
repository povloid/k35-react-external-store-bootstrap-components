"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModalFooter = exports.ModalBody = exports.ModalHeader = exports.Modal = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_external_store_1 = require("@k35/react-external-store");
const react_1 = require("react");
let id = 0;
function generateNextModalId() {
    return `modal-${id++}`;
}
const modalsIds = new Set([]);
function addModalId(modalId) {
    modalsIds.add(modalId);
    console.debug("Создано модальное окно:", modalId);
}
function deleteModalId(modalId) {
    modalsIds.delete(modalId);
    console.debug("Удалено модальное окно:", modalId);
}
const Modal = (props) => {
    const [id] = (0, react_1.useState)(generateNextModalId());
    (0, react_1.useEffect)(() => {
        addModalId(id);
        return () => {
            deleteModalId(id);
        };
    }, [id]);
    const { show } = (0, react_external_store_1.useCursor)(props.cursor);
    if (show) {
        document.body.classList.add("modal-open");
        document.body.style.overflow = "hidden";
    }
    else {
        document.body.classList.remove("modal-open");
        document.body.style.overflow = "auto";
    }
    const size = props.size ? `modal-${props.size}` : "";
    const centred = props.centred ? "modal-dialog-centered" : "";
    return ((0, jsx_runtime_1.jsx)("div", { id: id, tabIndex: -1, "aria-labelledby": "exampleModalLabel", className: show ? "modal fade show" : "modal fade", "aria-hidden": !show, "aria-modal": show, style: (show ? {
            display: "block",
            backgroundColor: "rgba(0, 0, 0, 0.2)",
            ...(props.size === "fullscreen" ? { padding: 0 } : {})
        } : { display: "none" }), role: show ? "dialog" : undefined, children: (0, jsx_runtime_1.jsx)("div", { className: `modal-dialog ${size} ${centred}`, children: (0, jsx_runtime_1.jsx)("div", { className: "modal-content", children: show ? props.children : null }) }) }));
};
exports.Modal = Modal;
const ModalHeader = (props) => {
    return ((0, jsx_runtime_1.jsxs)("div", { className: "modal-header", children: [(0, jsx_runtime_1.jsx)("h1", { className: "modal-title fs-5", id: "exampleModalLabel", children: props.children || "Title" }), props.onClose
                ? (0, jsx_runtime_1.jsx)("button", { type: "button", className: "btn-close", "data-bs-dismiss": "modal", "aria-label": "Close", onClick: (e) => {
                        e.stopPropagation();
                        if (props.onClose)
                            props.onClose();
                    } })
                : null] }));
};
exports.ModalHeader = ModalHeader;
const ModalBody = ({ children }) => ((0, jsx_runtime_1.jsx)("div", { className: "modal-body", children: children }));
exports.ModalBody = ModalBody;
const ModalFooter = (props) => {
    return ((0, jsx_runtime_1.jsx)("div", { className: "modal-footer", children: props.children }));
};
exports.ModalFooter = ModalFooter;
//# sourceMappingURL=ModalView.js.map