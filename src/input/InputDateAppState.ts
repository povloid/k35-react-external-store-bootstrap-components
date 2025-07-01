import { asUpdate } from "@k35/fp";


export type InputDateAppState = string

export const inputDateAppStateInit: InputDateAppState = ""

export const newInputDateAppStateInit = (): InputDateAppState => ""


export const inputDateValue = (state: InputDateAppState): Date | undefined =>
    state?.trim().length > 0
        ? new Date(state)
        : undefined;

export const getInputDateValueWithTZ = (state: InputDateAppState): Date | undefined =>
    state?.trim().length > 0
        ? new Date(Date.parse(state) + new Date().getTimezoneOffset() * 60 * 1000)
        : undefined;

export const inputDateSetValue = (state: InputDateAppState, date?: Date): InputDateAppState => {

    if (!date) return ""

    return date.toISOString()

}

export const inputDateSetValueU = asUpdate(inputDateSetValue)
