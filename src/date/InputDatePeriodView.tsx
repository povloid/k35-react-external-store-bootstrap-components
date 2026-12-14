import { Cursor, useCursor } from "@k35/react-external-store"
import { Fragment } from "react/jsx-runtime"
import { Button } from "../button/ButtonView"
import { IconMdi } from "../icon/IconMdiView"
import { InputDate } from "../input/InputDateView"

import { disableToDate, enableToDate, InputDatePeriodAppState } from "./InputDatePeriodAppState"



export const InputDatePeriod = ({
    cursor
}: {
    cursor: Cursor<InputDatePeriodAppState>
}) => {

    const state = useCursor(cursor)

    return (
        <Fragment>
            <label>{state.enableToDate ? "Дата начала:" : "Дата:"}</label>
            <div className="input-group mb-3">
                <InputDate cursor={cursor.createCursorOn("fromDate")} />
                <Button type="outline-secondary"
                    onClick={() => cursor.update(enableToDate).push()}
                    active={state.enableToDate}>
                    <IconMdi iname="calendar-range" />
                </Button>
            </div>
            {
                state.enableToDate &&
                <Fragment>
                    <label>Дата окончания:</label>
                    <div className="input-group mb-3">
                        <InputDate cursor={cursor.createCursorOn("toDate")} />
                        <Button type="outline-secondary"
                            onClick={() => cursor.update(disableToDate).push()}
                        >
                            <IconMdi iname="close" />
                        </Button>
                    </div>
                </Fragment>
            }

        </Fragment>
    )
}
