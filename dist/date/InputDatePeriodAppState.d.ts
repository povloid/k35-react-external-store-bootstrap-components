import { InputDateAppState } from "../input/InputDateAppState";
export interface InputDatePeriodAppState {
    fromDate: InputDateAppState;
    toDate: InputDateAppState;
    enableToDate: boolean;
}
export declare const newInputDatePeriodAppState: () => InputDatePeriodAppState;
export interface DatePeriod {
    fromDate?: Date;
    toDate?: Date;
}
export declare const setInputDatePeriodValue: (state: InputDatePeriodAppState, value: DatePeriod) => InputDatePeriodAppState;
export declare const setInputDatePeriodValueAsUpdate: (arg2: DatePeriod) => (arg1: InputDatePeriodAppState) => InputDatePeriodAppState;
export declare const getInputDatePeriodValue: (state: InputDatePeriodAppState) => DatePeriod | undefined;
export declare const getInputDatePeriodValueWithTz: (state: InputDatePeriodAppState) => DatePeriod | undefined;
export declare const enableToDate: (state: InputDatePeriodAppState) => InputDatePeriodAppState;
export declare const disableToDate: (state: InputDatePeriodAppState) => InputDatePeriodAppState;
