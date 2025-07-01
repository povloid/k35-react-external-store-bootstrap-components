import { asUpdate } from "@k35/fp";
import { getInputDateValueWithTZ, InputDateAppState, inputDateValue, newInputDateAppStateInit } from "../input/InputDateAppState";


export interface InputDatePeriodAppState {
    fromDate: InputDateAppState,
    toDate: InputDateAppState
    enableToDate: boolean
}

export const newInputDatePeriodAppState = (): InputDatePeriodAppState =>
    structuredClone({
        fromDate: newInputDateAppStateInit(),
        toDate: newInputDateAppStateInit(),
        enableToDate: false
    })

export interface DatePeriod {
    fromDate?: Date
    toDate?: Date
}

export const setInputDatePeriodValue = (state: InputDatePeriodAppState, value: DatePeriod): InputDatePeriodAppState => ({
    ...state,
    fromDate: newInputDateAppStateInit(),
    toDate: newInputDateAppStateInit(),
    enableToDate: Boolean(value.toDate)
})

export const setInputDatePeriodValueAsUpdate = asUpdate(setInputDatePeriodValue)

export const getInputDatePeriodValue = (state: InputDatePeriodAppState): DatePeriod | undefined =>
    state.fromDate
        ? ({
            fromDate: inputDateValue(state.fromDate),
            toDate: state.enableToDate ? inputDateValue(state.toDate) : undefined
        })
        : undefined

export const getInputDatePeriodValueWithTz = (state: InputDatePeriodAppState): DatePeriod | undefined =>
    state.fromDate
        ? ({
            fromDate: getInputDateValueWithTZ(state.fromDate),
            toDate: state.enableToDate ? getInputDateValueWithTZ(state.toDate) : undefined
        })
        : undefined

export const enableToDate = (state: InputDatePeriodAppState): InputDatePeriodAppState => ({
    ...state,
    enableToDate: true
})

export const disableToDate = (state: InputDatePeriodAppState): InputDatePeriodAppState => ({
    ...state,
    enableToDate: false
})