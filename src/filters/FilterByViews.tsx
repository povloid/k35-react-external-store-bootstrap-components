import { Cursor, useCursor } from "@k35/react-external-store"
import { ReactNode } from "react"
import { fileterBySetActiveAsU, FilterByAppState } from "./FilterByAppState"

export const FiterBlock = ({
    cursor,
    children,
    className,
    onClose
}: {
    cursor: Cursor<FilterByAppState>
    children?: ReactNode
    className?: string
    onClose?: () => void
}) => {
    const { isActive, title } = useCursor(cursor)

    if (!isActive) return

    return (
        <div className={className}>
            <div className="d-flex justify-content-start">
                <small>
                    <button
                        type="button"
                        className="btn-close"
                        onClick={(e) => {
                            e.stopPropagation()
                            cursor.update(fileterBySetActiveAsU(false)).push()

                            if (onClose) onClose()
                        }}></button>
                </small>
                <label>{title}</label>
            </div>
            {children}
        </div >
    )
}
