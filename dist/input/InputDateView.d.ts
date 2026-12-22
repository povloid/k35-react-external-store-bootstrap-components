import { Cursor } from "@k35/react-external-store";
import { InputDateAppState } from "./InputDateAppState";
export declare const InputDate: (props: {
    id?: string;
    placeholder?: string;
    cursor: Cursor<InputDateAppState>;
    size?: "xl" | "lg" | "sm";
    className?: string;
    disabled?: boolean;
}) => import("react").JSX.Element;
