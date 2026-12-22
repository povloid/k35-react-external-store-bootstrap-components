import { Cursor, useCursor } from "@k35/react-external-store";
import { InputDateAppState } from "./InputDateAppState";

export const InputDate = (props: {
    id?: string;
    placeholder?: string;
    cursor: Cursor<InputDateAppState>;
    size?: "xl" | "lg" | "sm"
    className?: string
    disabled?: boolean
}) => {
    const { cursor } = props;
    const value = useCursor(cursor);

    const onChange = (e: { target: { value: string } }) =>
        cursor.update(() => e.target.value).push();

    const className = "form-control"
        + (props.size ? ` form-control-${props.size}` : "")
        + (props.className ? ` ${props.className}` : "")

    return (
        <input className={className}
            id={props.id}
            value={value}
            onChange={onChange}
            type="date"
            placeholder={props.placeholder}
            disabled={props.disabled}
        />
    )
};